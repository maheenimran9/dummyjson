import 'dotenv/config';
import express from 'express';
import type { Request, Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createApiRouter } from './src/server/apiRouter.ts';
import { getDataStore } from './src/server/db.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.set('trust proxy', true);
app.set('view engine', 'ejs');
app.set('views', path.resolve(__dirname, 'views'));

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve(__dirname, 'public')));

function getBaseUrl(req: Request): string {
  const forwardedProto = req.get('x-forwarded-proto');
  const proto = forwardedProto ? forwardedProto.split(',')[0].trim() : req.protocol;
  const host = req.get('host') || `localhost:${PORT}`;
  return `${proto}://${host}`;
}

// REST API routes
app.use('/api', createApiRouter());

// API 404 fallback
app.use('/api/*', (_req: Request, res: Response) => {
  res.status(404).json({ message: 'API endpoint not found.' });
});

// Server-Rendered EJS Pages
app.get('/', async (req: Request, res: Response) => {
  try {
    const store = await getDataStore();
    const counts = await store.getCounts();
    const totalRecords = Object.values(counts).reduce((sum, n) => sum + n, 0);
    const engineLabel = store.mode === 'mongodb' ? 'MongoDB (MongoClient)' : 'In-Memory Store';

    res.render('index', {
      title: 'DummyData — REST API & Documentation Portal',
      description:
        'Full-stack mock REST data API and server-rendered EJS documentation portal built with Node.js, Express, and MongoDB.',
      baseUrl: getBaseUrl(req),
      counts,
      totalRecords,
      engineLabel,
    });
  } catch (error) {
    console.error('[GET /] render error:', error);
    res.status(500).send('Failed to render home page.');
  }
});

app.get('/about', async (req: Request, res: Response) => {
  try {
    const store = await getDataStore();
    const counts = await store.getCounts();
    const engineLabel = store.mode === 'mongodb' ? 'MongoDB (MongoClient)' : 'In-Memory Store';

    res.render('about', {
      title: 'About — DummyData REST API',
      description: 'Architecture, tech stack, and developer overview for the DummyData REST API & Documentation Portal.',
      baseUrl: getBaseUrl(req),
      counts,
      engineLabel,
    });
  } catch (error) {
    console.error('[GET /about] render error:', error);
    res.status(500).send('Failed to render about page.');
  }
});

app.get('/docs', async (req: Request, res: Response) => {
  try {
    const store = await getDataStore();
    const counts = await store.getCounts();

    res.render('docs', {
      title: 'Documentation — DummyData REST API',
      description: 'Interactive documentation for Posts, Products, Users, and Recipes REST endpoints.',
      baseUrl: getBaseUrl(req),
      counts,
    });
  } catch (error) {
    console.error('[GET /docs] render error:', error);
    res.status(500).send('Failed to render documentation page.');
  }
});

// Mount Vite middleware in non-production for any auxiliary asset requests
if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
  const { createServer: createViteServer } = await import('vite');
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  });
  app.use(vite.middlewares);
}

if (!process.env.VERCEL) {
  getDataStore()
    .then(() => {
      app.listen(PORT, 'localhost', () => {
        console.log(`Server listening on http://localhost:${PORT}`);
      });
    })
    .catch((err) => {
      console.error('Fatal startup error:', err);
      process.exit(1);
    });
}

export default app;
