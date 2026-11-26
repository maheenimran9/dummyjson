import { useEffect, useState } from 'react';
import { CodeBlock } from './CodeBlock.jsx';

const PRESETS = {
  'posts-list': {
    label: 'Preset: List Posts (limit=5)',
    method: 'GET',
    path: '/api/posts?limit=5&skip=0',
    body: '',
  },
  'posts-single': {
    label: 'Preset: Single Post (#1)',
    method: 'GET',
    path: '/api/posts/1',
    body: '',
  },
  'products-list': {
    label: 'Preset: List Products (limit=5)',
    method: 'GET',
    path: '/api/products?limit=5&skip=0',
    body: '',
  },
  'users-list': {
    label: 'Preset: List Users (limit=5)',
    method: 'GET',
    path: '/api/users?limit=5&skip=0',
    body: '',
  },
  'recipes-list': {
    label: 'Preset: List Recipes (limit=5)',
    method: 'GET',
    path: '/api/recipes?limit=5&skip=0',
    body: '',
  },
  'products-create': {
    label: 'Preset: POST New Product',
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
    label: 'Preset: PATCH Post #1',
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

export function ApiPlayground() {
  const [presetKey, setPresetKey] = useState('posts-list');
  const [method, setMethod] = useState('GET');
  const [endpoint, setEndpoint] = useState('/api/posts?limit=5&skip=0');
  const [payload, setPayload] = useState('');
  const [statusLabel, setStatusLabel] = useState('Ready');
  const [statusOk, setStatusOk] = useState(true);
  const [latency, setLatency] = useState('-');
  const [output, setOutput] = useState('{}');

  const executeRequest = async (reqMethod, reqPath, reqBody) => {
    const cleanPath = reqPath.trim().startsWith('/api/') ? reqPath.trim() : '/api/posts';
    const opts = { method: reqMethod };

    if (reqMethod === 'POST' || reqMethod === 'PUT' || reqMethod === 'PATCH') {
      opts.headers = { 'Content-Type': 'application/json' };
      opts.body = reqBody || '{}';
    }

    const started = performance.now();
    setStatusLabel('Sending...');

    try {
      const res = await fetch(cleanPath, opts);
      const elapsed = Math.round(performance.now() - started);
      const data = await res.json();
      setStatusLabel(`${res.status} ${res.statusText}`);
      setStatusOk(res.ok);
      setLatency(`${elapsed} ms`);
      setOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setStatusLabel('Network Error');
      setStatusOk(false);
      setLatency('-');
      setOutput(
        JSON.stringify(
          { error: err instanceof Error ? err.message : String(err) },
          null,
          2
        )
      );
    }
  };

  useEffect(() => {
    executeRequest('GET', '/api/posts?limit=5&skip=0', '');
  }, []);

  const handlePresetChange = (key) => {
    setPresetKey(key);
    const chosen = PRESETS[key];
    if (!chosen) return;
    setMethod(chosen.method);
    setEndpoint(chosen.path);
    setPayload(chosen.body);
    executeRequest(chosen.method, chosen.path, chosen.body);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    executeRequest(method, endpoint, payload);
  };

  const needsBody = method === 'POST' || method === 'PUT' || method === 'PATCH';

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap items-center gap-3 border-b border-slate-200 bg-slate-50 px-5 py-4"
      >
        <select
          value={presetKey}
          onChange={(e) => handlePresetChange(e.target.value)}
          aria-label="Choose preset request"
          className="h-10 rounded-md border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900"
        >
          {Object.entries(PRESETS).map(([key, cfg]) => (
            <option key={key} value={key}>
              {cfg.label}
            </option>
          ))}
        </select>

        <select
          value={method}
          onChange={(e) => setMethod(e.target.value)}
          aria-label="HTTP Method"
          className="h-10 rounded-md border border-slate-300 bg-white px-3 font-mono text-sm font-semibold text-slate-900"
        >
          <option value="GET">GET</option>
          <option value="POST">POST</option>
          <option value="PUT">PUT</option>
          <option value="PATCH">PATCH</option>
          <option value="DELETE">DELETE</option>
        </select>

        <input
          type="text"
          value={endpoint}
          onChange={(e) => setEndpoint(e.target.value)}
          aria-label="API endpoint path"
          className="h-10 min-w-[220px] flex-1 rounded-md border border-slate-300 bg-white px-3 font-mono text-sm text-slate-900"
        />

        <button
          type="submit"
          className="h-10 shrink-0 cursor-pointer whitespace-nowrap rounded-md bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
        >
          Send Request
        </button>
      </form>

      {needsBody && (
        <div className="border-b border-slate-200 bg-slate-50 px-5 py-4">
          <label htmlFor="pgPayload" className="mb-2 block text-xs font-semibold text-slate-600">
            Request JSON Body
          </label>
          <textarea
            id="pgPayload"
            value={payload}
            onChange={(e) => setPayload(e.target.value)}
            spellCheck={false}
            className="min-h-[104px] w-full rounded-md border border-slate-300 bg-white p-3 font-mono text-xs text-slate-900"
          />
        </div>
      )}

      <div className="flex items-center justify-between bg-[#161d22] px-5 py-3 font-mono text-xs text-slate-300">
        <span>
          Status:{' '}
          <strong className={statusOk ? 'text-emerald-300' : 'text-rose-300'}>{statusLabel}</strong>
        </span>
        <span className="tabular-nums">
          Latency: <strong>{latency}</strong>
        </span>
      </div>

      <CodeBlock
        rawText={output}
        language="json"
        showCopy={true}
        className="max-h-[380px] overflow-y-auto rounded-none border-none"
      />
    </div>
  );
}
