import { useState } from 'react';
import { CodeBlock } from '../components/CodeBlock.jsx';
import { ApiPlayground } from '../components/ApiPlayground.jsx';

export function HomePage({ stats, baseUrl, onNavigate }) {
  const [heroOpen, setHeroOpen] = useState(false);
  const [heroLoading, setHeroLoading] = useState(false);
  const [heroOutput, setHeroOutput] = useState('{}');

  const handleToggleHeroOutput = async () => {
    if (heroOpen) {
      setHeroOpen(false);
      return;
    }
    setHeroOpen(true);
    setHeroLoading(true);
    try {
      const res = await fetch('/api/posts/1');
      const data = await res.json();
      setHeroOutput(JSON.stringify(data, null, 2));
    } catch (err) {
      setHeroOutput(
        JSON.stringify({ error: err instanceof Error ? err.message : String(err) }, null, 2)
      );
    } finally {
      setHeroLoading(false);
    }
  };

  const counts = stats?.categories ?? { posts: 35, products: 32, users: 32, recipes: 32 };
  const totalRecords = stats?.totalRecords ?? 131;
  const engineLabel = stats?.engine ?? 'MongoDB (MongoClient)';

  const resourceCards = [
    {
      num: 'Category 01',
      title: 'Posts',
      count: counts.posts,
      desc: 'Editorial articles and social feed entries with tags, view counters, author references, and reaction counts.',
      basePath: '/api/posts',
      hash: '#posts',
    },
    {
      num: 'Category 02',
      title: 'Products',
      count: counts.products,
      desc: 'E-commerce catalog items complete with pricing, discount percentages, stock levels, ratings, SKUs, and categories.',
      basePath: '/api/products',
      hash: '#products',
    },
    {
      num: 'Category 03',
      title: 'Users',
      count: counts.users,
      desc: 'Structured user profiles including contact details, roles, company departments, and geographic addresses.',
      basePath: '/api/users',
      hash: '#users',
    },
    {
      num: 'Category 04',
      title: 'Recipes',
      count: counts.recipes,
      desc: 'Culinary dishes with ingredient lists, step-by-step instructions, prep and cook times, calories, and ratings.',
      basePath: '/api/recipes',
      hash: '#recipes',
    },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="border-b border-slate-200 py-14 lg:py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <p className="mb-3.5 text-sm font-medium text-indigo-600">
              React &middot; JavaScript (JSX) &middot; Express &middot; MongoDB
            </p>
            <h1 className="mb-5 max-w-[18ch] text-4xl font-bold leading-[1.12] text-slate-900 sm:text-5xl">
              Free realistic JSON data for frontend prototypes.
            </h1>
            <p className="mb-7 max-w-[56ch] text-[17px] leading-relaxed text-slate-600">
              Instant REST endpoints for posts, products, users, and recipes with pagination, field projection, search, and full MongoDB CRUD operations out of the box.
            </p>
            <div className="flex flex-wrap items-center gap-3.5">
              <a
                href="/docs"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/docs');
                }}
                className="inline-flex items-center justify-center rounded-md bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
              >
                Read Documentation
              </a>
              <a
                href="#playground"
                className="inline-flex items-center justify-center rounded-md border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-300 hover:bg-slate-50"
              >
                Try Live Playground
              </a>
            </div>
          </div>

          <div>
            <div className="mb-4">
              <CodeBlock
                language="js"
                rawText={`fetch('${baseUrl}/api/posts/1')\n.then(res => res.json())\n.then(console.log);`}
              />
            </div>
            <div className="mb-3">
              <button
                type="button"
                onClick={handleToggleHeroOutput}
                aria-expanded={heroOpen}
                className="btn-show-output inline-flex min-w-[144px] cursor-pointer items-center justify-center rounded-md border-[1.5px] border-zinc-900 bg-white px-5 py-2.5 text-[15px] font-medium text-zinc-900 hover:bg-slate-50"
              >
                {heroLoading ? 'Loading...' : heroOpen ? 'Hide Output' : 'Show Output'}
              </button>
            </div>
            {heroOpen && <CodeBlock language="json" rawText={heroOutput} />}
          </div>
        </div>
      </section>

      {/* Platform Stats Strip */}
      <section aria-label="Platform metrics" className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 divide-y divide-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          <div className="px-6 py-6">
            <div className="font-mono text-3xl font-bold tabular-nums text-slate-900">
              {totalRecords}
            </div>
            <div className="mt-1 text-sm text-slate-500">Seeded JSON records</div>
          </div>
          <div className="px-6 py-6">
            <div className="font-mono text-3xl font-bold tabular-nums text-slate-900">4</div>
            <div className="mt-1 text-sm text-slate-500">Primary resource categories</div>
          </div>
          <div className="px-6 py-6">
            <div className="font-mono text-3xl font-bold tabular-nums text-slate-900">30</div>
            <div className="mt-1 text-sm text-slate-500">Default items per page</div>
          </div>
          <div className="px-6 py-6">
            <div className="pt-1 font-mono text-lg font-bold text-slate-900">{engineLabel}</div>
            <div className="mt-1 text-sm text-slate-500">Active storage backend</div>
          </div>
        </div>
      </section>

      {/* Quick-Start Resource Cards */}
      <section className="border-b border-slate-200 py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-9 max-w-[680px]">
            <h2 className="mb-2.5 text-[28px] font-bold text-slate-900">
              Quick-Start API Resources
            </h2>
            <p className="text-base text-slate-600">
              Every category supports paginated collection queries, single-document lookup by numeric ID or MongoDB ObjectId, search, and CRUD mutations.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {resourceCards.map((card) => (
              <article
                key={card.title}
                className="flex flex-col justify-between rounded-[10px] border border-slate-200 bg-white p-7 transition-colors hover:border-slate-300"
              >
                <div>
                  <div className="mb-2 text-[13px] tabular-nums text-slate-500">
                    {card.num} &middot; {card.count} items
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">{card.title}</h3>
                  <p className="mb-5 text-[15px] text-slate-600">{card.desc}</p>

                  <div className="mb-5 flex flex-col gap-2 border-y border-slate-200 py-3.5 font-mono text-[13px]">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-900">{card.basePath}</span>
                      <span className="font-semibold text-indigo-600">GET &middot; POST</span>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-slate-900">{card.basePath}/:id</span>
                      <span className="font-semibold text-indigo-600">
                        GET &middot; PUT &middot; DELETE
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={`/docs${card.hash}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/docs', card.hash);
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 hover:text-indigo-700 hover:underline"
                >
                  View {card.title} Docs &rarr;
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Live API Playground */}
      <section id="playground" className="scroll-mt-20 py-16">
        <div className="mx-auto max-w-[1200px] px-6">
          <div className="mb-9 max-w-[680px]">
            <h2 className="mb-2.5 text-[28px] font-bold text-slate-900">Live API Explorer</h2>
            <p className="text-base text-slate-600">
              Test live GET, POST, PUT, PATCH, and DELETE requests directly against the Express server and inspect the formatted JSON payload.
            </p>
          </div>
          <ApiPlayground />
        </div>
      </section>
    </main>
  );
}
