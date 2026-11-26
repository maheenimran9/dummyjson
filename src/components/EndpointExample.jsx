import { useState } from 'react';
import { Link2 } from 'lucide-react';
import { CodeBlock } from './CodeBlock.jsx';

export function EndpointExample({
  id,
  title,
  description,
  code,
  endpoint,
  method = 'GET',
  requestBody,
}) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [outputJson, setOutputJson] = useState('');
  const [copiedAnchor, setCopiedAnchor] = useState(false);

  const handleToggleOutput = async () => {
    if (open) {
      setOpen(false);
      return;
    }

    setOpen(true);
    setLoading(true);

    try {
      const fetchOpts = { method };
      if (method !== 'GET' && method !== 'DELETE' && requestBody) {
        fetchOpts.headers = { 'Content-Type': 'application/json' };
        fetchOpts.body = JSON.stringify(requestBody);
      }
      const res = await fetch(endpoint, fetchOpts);
      const data = await res.json();
      setOutputJson(JSON.stringify(data, null, 2));
    } catch (err) {
      setOutputJson(
        JSON.stringify(
          {
            error: 'Failed to fetch live output',
            message: err instanceof Error ? err.message : String(err),
          },
          null,
          2
        )
      );
    } finally {
      setLoading(false);
    }
  };

  const handleAnchorClick = () => {
    const url = `${window.location.origin}${window.location.pathname}#${id}`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setCopiedAnchor(true);
    setTimeout(() => setCopiedAnchor(false), 1200);
  };

  return (
    <section id={id} className="mb-11 scroll-mt-24">
      <h3 className="mb-2 flex items-center gap-2.5 text-2xl font-semibold text-slate-900">
        <span>{title}</span>
        <a
          href={`#${id}`}
          onClick={handleAnchorClick}
          title={copiedAnchor ? 'Link copied' : `Copy link to ${title}`}
          aria-label={`Copy link to ${title}`}
          className="inline-flex items-center text-indigo-600 opacity-85 transition-opacity hover:opacity-100"
        >
          <Link2 className="h-[18px] w-[18px]" />
        </a>
      </h3>

      <p className="mb-4 max-w-[72ch] text-[15.5px] text-slate-600">{description}</p>

      <div className="mb-4">
        <CodeBlock rawText={code} language="js" />
      </div>

      <div className="mb-3 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={handleToggleOutput}
          aria-expanded={open}
          className="btn-show-output inline-flex min-w-[144px] cursor-pointer items-center justify-center rounded-md border-[1.5px] border-zinc-900 bg-white px-5 py-2.5 text-[15px] font-medium text-zinc-900 hover:bg-slate-50"
        >
          {loading ? 'Loading...' : open ? 'Hide Output' : 'Show Output'}
        </button>
      </div>

      {open && (
        <div className="mt-3">
          <CodeBlock rawText={outputJson || '{}'} language="json" />
        </div>
      )}
    </section>
  );
}
