import { useState } from 'react';

function renderJsLine(line, lineIdx) {
  const tokenRegex =
    /('[^']*'|"[^"]*")|\b(fetch|then|console|JSON|stringify)\b|\b(const|let|var|return|await|async)\b|(=>)|\b(\d+(?:\.\d+)?)\b/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const [full, strTok, fnTok, kwTok, arrowTok, numTok] = match;
    const key = `${lineIdx}-${match.index}`;
    if (strTok) {
      parts.push(
        <span key={key} className="text-[#7ec699]">
          {strTok}
        </span>
      );
    } else if (fnTok) {
      parts.push(
        <span key={key} className="text-[#e68a5c]">
          {fnTok}
        </span>
      );
    } else if (kwTok || arrowTok) {
      parts.push(
        <span key={key} className="text-[#7dd3fc]">
          {kwTok || arrowTok}
        </span>
      );
    } else if (numTok) {
      parts.push(
        <span key={key} className="text-[#f08d49]">
          {numTok}
        </span>
      );
    } else {
      parts.push(full);
    }
    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

function renderJsonLine(line, lineIdx) {
  const tokenRegex =
    /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?)/g;

  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(line)) !== null) {
    if (match.index > lastIndex) {
      parts.push(line.slice(lastIndex, match.index));
    }
    const [full, strTok, colonPart, boolTok, numTok] = match;
    const key = `${lineIdx}-${match.index}`;
    if (strTok) {
      if (colonPart) {
        parts.push(
          <span key={key}>
            <span className="text-[#f0c674]">{strTok}</span>
            <span className="text-slate-300">{colonPart}</span>
          </span>
        );
      } else {
        parts.push(
          <span key={key} className="text-[#7ec699]">
            {strTok}
          </span>
        );
      }
    } else if (boolTok) {
      parts.push(
        <span key={key} className="text-[#cc99cd]">
          {boolTok}
        </span>
      );
    } else if (numTok) {
      parts.push(
        <span key={key} className="text-[#f08d49]">
          {numTok}
        </span>
      );
    } else {
      parts.push(full);
    }
    lastIndex = match.index + full.length;
  }

  if (lastIndex < line.length) {
    parts.push(line.slice(lastIndex));
  }

  return parts;
}

export function CodeBlock({ rawText, language, className = '', showCopy = true }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(rawText).then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      });
    }
  };

  const lines = rawText.split('\n');

  return (
    <div
      className={`relative overflow-x-auto rounded-lg border border-[#2c3842] bg-[#1e272e] px-6 py-5 font-mono text-sm leading-[1.65] text-slate-200 ${className}`}
    >
      {showCopy && (
        <button
          type="button"
          onClick={handleCopy}
          className="absolute top-3 right-3 rounded border border-white/15 bg-white/10 px-2.5 py-1 font-sans text-xs font-medium text-slate-300 transition-colors hover:bg-white/15 hover:text-white"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      )}
      <pre className="m-0 whitespace-pre">
        {lines.map((line, i) => (
          <div key={i}>{language === 'js' ? renderJsLine(line, i) : renderJsonLine(line, i)}</div>
        ))}
      </pre>
    </div>
  );
}
