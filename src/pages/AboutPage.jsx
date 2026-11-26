export function AboutPage({ stats, onNavigate }) {
  const totalRecords = stats?.totalRecords ?? 131;
  const engineLabel = stats?.engine ?? 'In-Memory Mongo-Compatible Store';

  const steps = [
    {
      num: '01',
      title: 'Client Request',
      desc: 'React JSX components, fetch scripts, or Postman send HTTP requests to /api/* endpoints.',
    },
    {
      num: '02',
      title: 'Express Router',
      desc: 'Validates pagination query parameters, sanitizes JSON bodies, and checks numeric or ObjectId identifiers.',
    },
    {
      num: '03',
      title: 'MongoClient Driver',
      desc: 'Executes .find(), .findOne(), .insertOne(), .updateOne(), and .deleteOne() operations safely.',
    },
    {
      num: '04',
      title: 'Structured Output',
      desc: 'Returns predictable JSON envelopes with total, skip, and limit metadata.',
    },
  ];

  return (
    <main>
      <section className="border-b border-slate-200 py-14">
        <div className="mx-auto max-w-[1200px] px-6">
          <p className="mb-3 text-sm font-medium text-indigo-600">
            Architecture &amp; Project Overview
          </p>
          <h1 className="mb-4 max-w-3xl text-3xl font-bold text-slate-900 sm:text-[42px] sm:leading-[1.15]">
            Built to power rapid UI development and API testing.
          </h1>
          <p className="max-w-[66ch] text-[17px] leading-relaxed text-slate-600">
            DummyData is a full-stack mock REST API and interactive React documentation portal inspired by DummyJSON. It exposes predictable JSON endpoints backed by MongoDB and Express without requiring external API keys.
          </p>
        </div>
      </section>

      <section className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-8 max-w-[680px]">
            <h2 className="mb-2.5 text-[28px] font-bold text-slate-900">
              Request Lifecycle &amp; Architecture
            </h2>
            <p className="text-base text-slate-600">
              Clean separation between the React JSX frontend and stateless Express JSON resource handlers.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.num}
                className="rounded-lg border border-slate-200 bg-slate-50 p-5"
              >
                <div className="mb-1.5 font-mono text-[13px] font-bold text-indigo-600">
                  {step.num}
                </div>
                <h3 className="mb-1.5 text-base font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 md:grid-cols-2">
          <article className="rounded-[10px] border border-slate-200 bg-white p-7">
            <h3 className="mb-2.5 text-lg font-bold text-slate-900">Technology Stack</h3>
            <p className="mb-3 text-[15px] text-slate-600">
              Built with JavaScript (JSX), React, Express, and MongoDB.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-slate-600">
              <li>
                <strong className="text-slate-900">Frontend:</strong> React 19 (JSX), Vite, and Tailwind CSS
              </li>
              <li>
                <strong className="text-slate-900">Backend:</strong> Node.js &amp; Express.js REST API (ES Modules)
              </li>
              <li>
                <strong className="text-slate-900">Database:</strong> Native MongoDB driver (<code>MongoClient</code> &amp; <code>ObjectId</code>) with auto-seeded in-memory fallback
              </li>
              <li>
                <strong className="text-slate-900">API Capabilities:</strong> Pagination (<code>limit</code>, <code>skip</code>), field projection (<code>select</code>), search, and full CRUD
              </li>
            </ul>
          </article>

          <article className="rounded-[10px] border border-slate-200 bg-white p-7">
            <h3 className="mb-2.5 text-lg font-bold text-slate-900">
              Developer &amp; Assignment Information
            </h3>
            <p className="mb-3 text-[15px] text-slate-600">
              Built for Modern Web Application Development — Backend Assignment 01.
            </p>
            <ul className="list-disc space-y-2 pl-5 text-[15px] text-slate-600">
              <li>
                <strong className="text-slate-900">Developer:</strong> Maheen Imran
              </li>
              <li>
                <strong className="text-slate-900">Program:</strong> Saylani Mass IT Training (WMA Batch-18)
              </li>
              <li>
                <strong className="text-slate-900">Active Storage Mode:</strong> {engineLabel} ({totalRecords} records)
              </li>
            </ul>
            <div className="mt-6">
              <a
                href="/docs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/docs');
                }}
                className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Open API Documentation
              </a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}
