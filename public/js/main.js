(function () {
  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function highlightJson(obj) {
    const jsonText = typeof obj === 'string' ? obj : JSON.stringify(obj, null, 2);
    const escaped = escapeHtml(jsonText);
    return escaped.replace(
      /(&quot;(?:\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\&])*&quot;(\s*:)?|\b(?:true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g,
      function (match) {
        if (/^&quot;/.test(match)) {
          if (/:$/.test(match)) {
            const keyPart = match.slice(0, -1);
            return '<span class="tok-key">' + keyPart + '</span><span class="tok-punc">:</span>';
          }
          return '<span class="tok-str">' + match + '</span>';
        }
        if (/^(true|false|null)$/.test(match)) {
          return '<span class="tok-bool">' + match + '</span>';
        }
        return '<span class="tok-num">' + match + '</span>';
      }
    );
  }

  // Mobile navigation toggle
  const menuBtn = document.getElementById('mobileMenuBtn');
  const mobilePanel = document.getElementById('mobileNavPanel');
  if (menuBtn && mobilePanel) {
    menuBtn.addEventListener('click', function () {
      const isOpen = mobilePanel.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });
  }

  // Copy code snippet buttons
  document.querySelectorAll('.copy-code-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const box = btn.closest('.code-box');
      if (!box) return;
      const pre = box.querySelector('pre');
      if (!pre) return;
      const text = pre.textContent || '';
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          const prev = btn.textContent;
          btn.textContent = 'Copied';
          setTimeout(function () {
            btn.textContent = prev;
          }, 1500);
        });
      }
    });
  });

  // Docs Show Output / Hide Output toggle buttons (Screenshots 1 & 2)
  document.querySelectorAll('.btn-output[data-endpoint]').forEach(function (btn) {
    btn.addEventListener('click', async function () {
      const targetId = btn.getAttribute('data-target');
      const endpoint = btn.getAttribute('data-endpoint');
      const method = (btn.getAttribute('data-method') || 'GET').toUpperCase();
      const bodyRaw = btn.getAttribute('data-body') || '';
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel || !endpoint) return;

      const isOpen = panel.classList.contains('open');
      if (isOpen) {
        panel.classList.remove('open');
        btn.textContent = 'Show Output';
        btn.setAttribute('aria-expanded', 'false');
        return;
      }

      btn.textContent = 'Loading...';
      btn.setAttribute('aria-expanded', 'true');
      panel.classList.add('open');

      const preEl = panel.querySelector('pre');
      if (!preEl) return;

      try {
        const fetchOpts = { method: method, headers: {} };
        if (method !== 'GET' && method !== 'DELETE' && bodyRaw) {
          fetchOpts.headers['Content-Type'] = 'application/json';
          fetchOpts.body = bodyRaw;
        }
        const res = await fetch(endpoint, fetchOpts);
        const data = await res.json();
        preEl.innerHTML = highlightJson(data);
      } catch (err) {
        preEl.innerHTML = highlightJson({
          error: 'Failed to fetch live output',
          message: err instanceof Error ? err.message : String(err),
        });
      } finally {
        btn.textContent = 'Hide Output';
      }
    });
  });

  // Anchor link copy feedback on docs
  document.querySelectorAll('.doc-anchor-link').forEach(function (link) {
    link.addEventListener('click', function () {
      const href = link.getAttribute('href');
      if (href && navigator.clipboard && navigator.clipboard.writeText) {
        const fullUrl = window.location.origin + window.location.pathname + href;
        navigator.clipboard.writeText(fullUrl).catch(function () {});
      }
    });
  });

  // Docs mobile section jump
  const mobileJump = document.getElementById('docsMobileJump');
  if (mobileJump) {
    mobileJump.addEventListener('change', function () {
      if (mobileJump.value) {
        window.location.hash = mobileJump.value;
      }
    });
  }

  // Interactive API Playground (Home page & Docs)
  const pgForm = document.getElementById('apiPlaygroundForm');
  const pgMethod = document.getElementById('pgMethod');
  const pgEndpoint = document.getElementById('pgEndpoint');
  const pgPayloadWrap = document.getElementById('pgPayloadWrap');
  const pgPayload = document.getElementById('pgPayload');
  const pgOutput = document.getElementById('pgOutput');
  const pgStatus = document.getElementById('pgStatus');
  const pgTime = document.getElementById('pgTime');
  const pgPreset = document.getElementById('pgPreset');

  const PRESETS = {
    'posts-list': { method: 'GET', path: '/api/posts?limit=5&skip=0', body: '' },
    'posts-single': { method: 'GET', path: '/api/posts/1', body: '' },
    'products-list': { method: 'GET', path: '/api/products?limit=5&skip=0', body: '' },
    'users-list': { method: 'GET', path: '/api/users?limit=5&skip=0', body: '' },
    'recipes-list': { method: 'GET', path: '/api/recipes?limit=5&skip=0', body: '' },
    'products-create': {
      method: 'POST',
      path: '/api/products',
      body: JSON.stringify(
        {
          title: 'Wireless Mechanical Numpad',
          description: 'Compact aluminum mechanical numpad with programmable macros.',
          category: 'electronics',
          price: 49.99,
          stock: 25,
          brand: 'KeyForge',
        },
        null,
        2
      ),
    },
    'posts-update': {
      method: 'PATCH',
      path: '/api/posts/1',
      body: JSON.stringify(
        {
          title: 'Updated Post Title via PATCH',
          views: 420,
        },
        null,
        2
      ),
    },
  };

  function togglePayloadVisibility() {
    if (!pgMethod || !pgPayloadWrap) return;
    const m = pgMethod.value;
    pgPayloadWrap.style.display = m === 'POST' || m === 'PUT' || m === 'PATCH' ? 'block' : 'none';
  }

  async function runPlaygroundRequest() {
    if (!pgMethod || !pgEndpoint || !pgOutput || !pgStatus || !pgTime) return;
    const method = pgMethod.value;
    let path = pgEndpoint.value.trim();
    if (!path.startsWith('/api/')) {
      path = '/api/posts';
      pgEndpoint.value = path;
    }

    const opts = { method: method, headers: {} };
    if (method === 'POST' || method === 'PUT' || method === 'PATCH') {
      opts.headers['Content-Type'] = 'application/json';
      opts.body = pgPayload ? pgPayload.value : '{}';
    }

    const started = performance.now();
    pgStatus.textContent = 'Sending...';
    pgStatus.className = '';

    try {
      const res = await fetch(path, opts);
      const elapsed = Math.round(performance.now() - started);
      const data = await res.json();
      pgStatus.textContent = res.status + ' ' + res.statusText;
      pgStatus.className = res.ok ? 'pg-status-ok' : 'pg-status-err';
      pgTime.textContent = elapsed + ' ms';
      pgOutput.innerHTML = highlightJson(data);
    } catch (err) {
      pgStatus.textContent = 'Network Error';
      pgStatus.className = 'pg-status-err';
      pgTime.textContent = '-';
      pgOutput.innerHTML = highlightJson({
        error: err instanceof Error ? err.message : String(err),
      });
    }
  }

  if (pgForm && pgMethod && pgEndpoint) {
    togglePayloadVisibility();
    pgMethod.addEventListener('change', togglePayloadVisibility);

    if (pgPreset) {
      pgPreset.addEventListener('change', function () {
        const chosen = PRESETS[pgPreset.value];
        if (!chosen) return;
        pgMethod.value = chosen.method;
        pgEndpoint.value = chosen.path;
        if (pgPayload && chosen.body) {
          pgPayload.value = chosen.body;
        }
        togglePayloadVisibility();
        runPlaygroundRequest();
      });
    }

    pgForm.addEventListener('submit', function (e) {
      e.preventDefault();
      runPlaygroundRequest();
    });

    // Run initial preview automatically so playground opens populated
    runPlaygroundRequest();
  }
})();
