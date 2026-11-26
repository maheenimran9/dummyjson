import { useState } from 'react';
import { Link2 } from 'lucide-react';
import { EndpointExample } from '../components/EndpointExample.jsx';

export function DocsPage({ baseUrl }) {
  const [mobileSection, setMobileSection] = useState('#intro');

  const navGroups = [
    {
      title: 'Getting Started',
      links: [
        { href: '#intro', label: 'Overview' },
        { href: '#limit-skip', label: 'Limit and skip' },
        { href: '#crud-reference', label: 'CRUD & MongoDB Table' },
      ],
    },
    {
      title: 'Posts',
      links: [
        { href: '#posts-all', label: 'Get all posts' },
        { href: '#posts-single', label: 'Get a single post' },
        { href: '#posts-search', label: 'Search posts' },
        { href: '#posts-add', label: 'Add a post' },
        { href: '#posts-update', label: 'Update a post' },
        { href: '#posts-delete', label: 'Delete a post' },
      ],
    },
    {
      title: 'Products',
      links: [
        { href: '#products-all', label: 'Get all products' },
        { href: '#products-single', label: 'Get a single product' },
        { href: '#products-search', label: 'Search products' },
        { href: '#products-add', label: 'Add a product' },
        { href: '#products-update', label: 'Update a product' },
        { href: '#products-delete', label: 'Delete a product' },
      ],
    },
    {
      title: 'Users',
      links: [
        { href: '#users-all', label: 'Get all users' },
        { href: '#users-single', label: 'Get a single user' },
        { href: '#users-search', label: 'Search users' },
        { href: '#users-add', label: 'Add a user' },
        { href: '#users-update', label: 'Update a user' },
        { href: '#users-delete', label: 'Delete a user' },
      ],
    },
    {
      title: 'Recipes',
      links: [
        { href: '#recipes-all', label: 'Get all recipes' },
        { href: '#recipes-single', label: 'Get a single recipe' },
        { href: '#recipes-search', label: 'Search recipes' },
        { href: '#recipes-add', label: 'Add a recipe' },
        { href: '#recipes-update', label: 'Update a recipe' },
        { href: '#recipes-delete', label: 'Delete a recipe' },
      ],
    },
  ];

  const limitSkipLink = (
    <a href="#limit-skip" className="font-medium text-indigo-600 hover:underline">
      Limit and skip
    </a>
  );

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-10 px-6 pb-20 pt-10 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-12">
      {/* Sticky Left Sidebar */}
      <aside
        className="hidden self-start border-r border-slate-200 pr-4 lg:sticky lg:top-[88px] lg:block lg:max-h-[calc(100vh-110px)] lg:overflow-y-auto"
        aria-label="Documentation sections"
      >
        {navGroups.map((group) => (
          <div key={group.title} className="mb-6">
            <div className="mb-2 font-['Plus_Jakarta_Sans'] text-sm font-bold text-slate-900">
              {group.title}
            </div>
            <ul className="flex flex-col gap-1">
              {group.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="block rounded-md px-2.5 py-1.5 text-sm text-slate-600 transition-colors hover:bg-indigo-50 hover:text-indigo-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </aside>

      {/* Main Content */}
      <main className="min-w-0">
        {/* Mobile Section Jump */}
        <div className="mb-6 lg:hidden">
          <label htmlFor="docsMobileJump" className="mb-2 block text-xs font-semibold text-slate-600">
            Jump to section
          </label>
          <select
            id="docsMobileJump"
            value={mobileSection}
            onChange={(e) => {
              const target = e.target.value;
              setMobileSection(target);
              const el = document.querySelector(target);
              el?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="h-11 w-full rounded-md border border-slate-200 bg-white px-3 text-[15px]"
          >
            <option value="#intro">Overview &amp; Pagination</option>
            <option value="#crud-reference">CRUD &amp; MongoDB Reference Table</option>
            <option value="#posts">Posts Endpoints</option>
            <option value="#products">Products Endpoints</option>
            <option value="#users">Users Endpoints</option>
            <option value="#recipes">Recipes Endpoints</option>
          </select>
        </div>

        <div id="intro" className="mb-9 scroll-mt-24 border-b border-slate-200 pb-7">
          <h1 className="mb-2.5 text-4xl font-bold text-slate-900">API Documentation</h1>
          <p className="max-w-[68ch] text-[17px] text-slate-600">
            Use the REST endpoints below with <code>fetch()</code>, Axios, or Postman. Click{' '}
            <strong>Show Output</strong> on any example to execute a live request against this server and inspect the JSON response.
          </p>
        </div>

        {/* Pagination Guide */}
        <EndpointExample
          id="limit-skip"
          title="Limit and skip"
          description={
            <>
              Pass <code>limit</code> and <code>skip</code> query params to paginate through results, and <code>select</code> to project specific fields. Pass <code>limit=0</code> to retrieve all items.
            </>
          }
          code={`fetch('${baseUrl}/api/products?limit=5&skip=10&select=title,price')\n.then(res => res.json())\n.then(console.log);`}
          endpoint="/api/products?limit=5&skip=10&select=title,price"
        />

        {/* CRUD & MongoDB Reference Table (Screenshot 3) */}
        <section id="crud-reference" className="mb-12 scroll-mt-24">
          <h2 className="mb-3 flex items-center gap-2.5 text-2xl font-semibold text-slate-900">
            <span>MongoDB Driver &amp; CRUD Endpoints</span>
            <a
              href="#crud-reference"
              aria-label="Copy link to CRUD Endpoints Table"
              className="inline-flex items-center text-indigo-600 opacity-85 hover:opacity-100"
            >
              <Link2 className="h-[18px] w-[18px]" />
            </a>
          </h2>

          <div className="my-5 overflow-hidden rounded-[10px] border border-[#2a2f37] bg-[#14171a] text-slate-100">
            <div className="border-b border-[#2a2f37] px-6 py-4 text-[15px] text-slate-200">
              Your server exposes working JSON endpoints accessible by external tools (Postman, Frontend Apps, etc.) across{' '}
              <code>/api/posts</code>, <code>/api/products</code>, <code>/api/users</code>, and{' '}
              <code>/api/recipes</code>:
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead className="bg-[#20242a]">
                  <tr>
                    <th className="border-b border-[#2a2f37] px-5 py-3.5 font-semibold text-slate-300">
                      Method
                    </th>
                    <th className="border-b border-[#2a2f37] px-5 py-3.5 font-semibold text-slate-300">
                      Endpoint
                    </th>
                    <th className="border-b border-[#2a2f37] px-5 py-3.5 font-semibold text-slate-300">
                      Description
                    </th>
                    <th className="border-b border-[#2a2f37] px-5 py-3.5 font-semibold text-slate-300">
                      Expected Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#2a2f37]">
                    <td className="px-5 py-4 font-bold whitespace-nowrap text-white">GET</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        /api/products
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      Retrieve all documents using{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        .find().toArray()
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        200 OK
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-[#2a2f37]">
                    <td className="px-5 py-4 font-bold whitespace-nowrap text-white">GET</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        /api/products/:id
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      Retrieve a single document using{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        new ObjectId(id)
                      </span>{' '}
                      or numeric{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        id
                      </span>
                    </td>
                    <td className="px-5 py-4 whitespace-nowrap">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px]">
                        200 OK
                      </span>{' '}
                      or{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px]">
                        404
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-[#2a2f37]">
                    <td className="px-5 py-4 font-bold whitespace-nowrap text-white">POST</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        /api/products
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      Add a new document using{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        .insertOne()
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        201 Created
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-[#2a2f37]">
                    <td className="px-5 py-4 font-bold whitespace-nowrap text-white">PUT / PATCH</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        /api/products/:id
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      Update a document using{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        .updateOne()
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        200 OK
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-5 py-4 font-bold whitespace-nowrap text-white">DELETE</td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        /api/products/:id
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      Delete a document using{' '}
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        .deleteOne()
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <span className="inline-block rounded border border-[#343b44] bg-[#242930] px-2 py-0.5 font-mono text-[13px] whitespace-nowrap">
                        200 OK
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="border-t border-[#2a2f37] bg-[#111316] px-6 py-3.5 text-sm italic text-slate-400">
              Note: Handle missing documents and invalid IDs with proper try-catch blocks.
            </div>
          </div>
        </section>

        {/* ===================== POSTS ===================== */}
        <div id="posts" className="mb-14 scroll-mt-24 pt-4">
          <h2 className="mb-7 border-b border-slate-200 pb-3 text-[26px] font-bold text-slate-900">
            Posts
          </h2>

          <EndpointExample
            id="posts-all"
            title="Get all posts"
            description={
              <>
                By default you will get 30 items, use {limitSkipLink} to paginate through all items.
              </>
            }
            code={`fetch('${baseUrl}/api/posts')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts"
          />

          <EndpointExample
            id="posts-single"
            title="Get a single post"
            description={
              <>
                Retrieve a single post document by numeric <code>id</code> or 24-character MongoDB{' '}
                <code>ObjectId</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/posts/1')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts/1"
          />

          <EndpointExample
            id="posts-search"
            title="Search posts"
            description={
              <>
                Filter posts across titles, body copy, and tags using the <code>q</code> query parameter.
              </>
            }
            code={`fetch('${baseUrl}/api/posts/search?q=history')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts/search?q=history"
          />

          <EndpointExample
            id="posts-add"
            title="Add a new post"
            description={
              <>
                Insert a new post document via <code>POST</code> using <code>.insertOne()</code> and receive{' '}
                <code>201 Created</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/posts', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    title: 'I am in love with someone.',\n    body: 'Created directly via POST /api/posts.',\n    tags: ['life', 'express'],\n    userId: 5\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts"
            method="POST"
            requestBody={{
              title: 'I am in love with someone.',
              body: 'Created directly via POST /api/posts.',
              tags: ['life', 'express'],
              userId: 5,
            }}
          />

          <EndpointExample
            id="posts-update"
            title="Update a post"
            description={
              <>
                Update fields on an existing post via <code>PUT</code> or <code>PATCH</code> using{' '}
                <code>.updateOne()</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/posts/1', {\n  method: 'PATCH',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    title: 'I think I should shift to the moon'\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts/1"
            method="PATCH"
            requestBody={{ title: 'I think I should shift to the moon' }}
          />

          <EndpointExample
            id="posts-delete"
            title="Delete a post"
            description={
              <>
                Remove a post document via <code>DELETE</code> using <code>.deleteOne()</code> and return deleted metadata.
              </>
            }
            code={`fetch('${baseUrl}/api/posts/35', {\n  method: 'DELETE'\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/posts/35"
            method="DELETE"
          />
        </div>

        {/* ===================== PRODUCTS ===================== */}
        <div id="products" className="mb-14 scroll-mt-24 pt-4">
          <h2 className="mb-7 border-b border-slate-200 pb-3 text-[26px] font-bold text-slate-900">
            Products
          </h2>

          <EndpointExample
            id="products-all"
            title="Get all products"
            description={
              <>
                By default you will get 30 items, use {limitSkipLink} to paginate through all items.
              </>
            }
            code={`fetch('${baseUrl}/api/products')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products"
          />

          <EndpointExample
            id="products-single"
            title="Get a single product"
            description={
              <>
                Fetch a single product by numeric <code>id</code> or MongoDB <code>ObjectId</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/products/1')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products/1"
          />

          <EndpointExample
            id="products-search"
            title="Search products"
            description={
              <>
                Search products by title, description, brand, or category using <code>/api/products/search?q=</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/products/search?q=keyboard')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products/search?q=keyboard"
          />

          <EndpointExample
            id="products-add"
            title="Add a product"
            description={
              <>
                Create a new product via <code>POST /api/products</code> returning <code>201 Created</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/products', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    title: 'BMW Pencil',\n    category: 'office',\n    price: 12.5,\n    stock: 40\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products"
            method="POST"
            requestBody={{ title: 'BMW Pencil', category: 'office', price: 12.5, stock: 40 }}
          />

          <EndpointExample
            id="products-update"
            title="Update a product"
            description={
              <>
                Update product fields via <code>PUT</code> or <code>PATCH</code> on <code>/api/products/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/products/1', {\n  method: 'PUT',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    title: 'iPhone Galaxy +1',\n    price: 899\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products/1"
            method="PUT"
            requestBody={{ title: 'iPhone Galaxy +1', price: 899 }}
          />

          <EndpointExample
            id="products-delete"
            title="Delete a product"
            description={
              <>
                Delete a product by ID using <code>DELETE /api/products/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/products/32', {\n  method: 'DELETE'\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/products/32"
            method="DELETE"
          />
        </div>

        {/* ===================== USERS ===================== */}
        <div id="users" className="mb-14 scroll-mt-24 pt-4">
          <h2 className="mb-7 border-b border-slate-200 pb-3 text-[26px] font-bold text-slate-900">
            Users
          </h2>

          <EndpointExample
            id="users-all"
            title="Get all users"
            description={
              <>
                By default you will get 30 items, use {limitSkipLink} to paginate through all items.
              </>
            }
            code={`fetch('${baseUrl}/api/users')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users"
          />

          <EndpointExample
            id="users-single"
            title="Get a single user"
            description={
              <>
                Retrieve a single user profile by numeric <code>id</code> or MongoDB <code>ObjectId</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/users/1')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users/1"
          />

          <EndpointExample
            id="users-search"
            title="Search users"
            description="Find users by first name, last name, username, or email address."
            code={`fetch('${baseUrl}/api/users/search?q=Ayesha')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users/search?q=Ayesha"
          />

          <EndpointExample
            id="users-add"
            title="Add a user"
            description={
              <>
                Create a new user record via <code>POST /api/users</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/users', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    firstName: 'Muhammad',\n    lastName: 'Ovi',\n    age: 25,\n    email: 'muhammad.ovi@example.com'\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users"
            method="POST"
            requestBody={{
              firstName: 'Muhammad',
              lastName: 'Ovi',
              age: 25,
              email: 'muhammad.ovi@example.com',
            }}
          />

          <EndpointExample
            id="users-update"
            title="Update a user"
            description={
              <>
                Update user details via <code>PATCH /api/users/:id</code> or <code>PUT /api/users/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/users/2', {\n  method: 'PATCH',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    lastName: 'Owais'\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users/2"
            method="PATCH"
            requestBody={{ lastName: 'Owais' }}
          />

          <EndpointExample
            id="users-delete"
            title="Delete a user"
            description={
              <>
                Delete a user record by ID using <code>DELETE /api/users/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/users/32', {\n  method: 'DELETE'\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/users/32"
            method="DELETE"
          />
        </div>

        {/* ===================== RECIPES ===================== */}
        <div id="recipes" className="scroll-mt-24 pt-4">
          <h2 className="mb-7 border-b border-slate-200 pb-3 text-[26px] font-bold text-slate-900">
            Recipes
          </h2>

          <EndpointExample
            id="recipes-all"
            title="Get all recipes"
            description={
              <>
                By default you will get 30 items, use {limitSkipLink} to paginate through all items.
              </>
            }
            code={`fetch('${baseUrl}/api/recipes')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes"
          />

          <EndpointExample
            id="recipes-single"
            title="Get a single recipe"
            description="Retrieve a single recipe including ingredients, instructions, prep time, and cuisine metadata."
            code={`fetch('${baseUrl}/api/recipes/1')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes/1"
          />

          <EndpointExample
            id="recipes-search"
            title="Search recipes"
            description="Search recipes by dish name, cuisine, or tags."
            code={`fetch('${baseUrl}/api/recipes/search?q=Margherita')\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes/search?q=Margherita"
          />

          <EndpointExample
            id="recipes-add"
            title="Add a recipe"
            description={
              <>
                Insert a new recipe record via <code>POST /api/recipes</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/recipes', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    name: 'Sindhi Biryani',\n    cuisine: 'Pakistani',\n    prepTimeMinutes: 30,\n    cookTimeMinutes: 40,\n    servings: 6\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes"
            method="POST"
            requestBody={{
              name: 'Sindhi Biryani',
              cuisine: 'Pakistani',
              prepTimeMinutes: 30,
              cookTimeMinutes: 40,
              servings: 6,
            }}
          />

          <EndpointExample
            id="recipes-update"
            title="Update a recipe"
            description={
              <>
                Modify an existing recipe via <code>PATCH /api/recipes/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/recipes/1', {\n  method: 'PATCH',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({\n    servings: 6\n  })\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes/1"
            method="PATCH"
            requestBody={{ servings: 6 }}
          />

          <EndpointExample
            id="recipes-delete"
            title="Delete a recipe"
            description={
              <>
                Remove a recipe document via <code>DELETE /api/recipes/:id</code>.
              </>
            }
            code={`fetch('${baseUrl}/api/recipes/32', {\n  method: 'DELETE'\n})\n.then(res => res.json())\n.then(console.log);`}
            endpoint="/api/recipes/32"
            method="DELETE"
          />
        </div>
      </main>
    </div>
  );
}
