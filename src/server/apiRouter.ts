import express from 'express';
import type { Request, Response } from 'express';
import { getDataStore, sanitizePlainObject } from './db.ts';
import type { ResourceName, StoredRecord } from './db.ts';

const VALID_RESOURCES: ResourceName[] = ['posts', 'products', 'users', 'recipes'];

function isValidResource(value: string): value is ResourceName {
  return VALID_RESOURCES.includes(value as ResourceName);
}

function parseNonNegativeInt(raw: unknown, fallback: number, max = 100): number | null {
  if (raw === undefined || raw === null || raw === '') return fallback;
  if (typeof raw !== 'string') return null;
  if (!/^\d+$/.test(raw.trim())) return null;
  const parsed = Number(raw.trim());
  if (!Number.isSafeInteger(parsed) || parsed < 0) return null;
  return Math.min(parsed, max);
}

function applySelect(doc: StoredRecord, selectParam?: string): Record<string, unknown> {
  if (!selectParam || !selectParam.trim()) {
    return doc;
  }
  const fields = selectParam
    .split(',')
    .map((f) => f.trim())
    .filter((f) => f.length > 0 && !f.startsWith('$') && f !== '__proto__');

  if (fields.length === 0) return doc;

  const projected: Record<string, unknown> = { id: doc.id };
  for (const field of fields) {
    if (field in doc) {
      projected[field] = doc[field];
    }
  }
  return projected;
}

function validateCreatePayload(resource: ResourceName, body: Record<string, unknown>): string | null {
  if (Object.keys(body).length === 0) {
    return 'Request body must be a non-empty JSON object.';
  }
  if (resource === 'posts' && body.title !== undefined && typeof body.title !== 'string') {
    return 'Field "title" must be a string.';
  }
  if (resource === 'products' && body.price !== undefined && (typeof body.price !== 'number' || Number.isNaN(body.price) || body.price < 0)) {
    return 'Field "price" must be a non-negative number.';
  }
  if (resource === 'users' && body.email !== undefined && typeof body.email !== 'string') {
    return 'Field "email" must be a string.';
  }
  if (resource === 'recipes' && body.name !== undefined && typeof body.name !== 'string') {
    return 'Field "name" must be a string.';
  }
  return null;
}

export function createApiRouter(): express.Router {
  const router = express.Router();

  // CORS headers for public read/test API access from Postman & external frontend demos
  router.use((_req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
    next();
  });

  router.options('*', (_req, res) => {
    res.sendStatus(204);
  });

  router.get('/stats', async (_req: Request, res: Response) => {
    try {
      const store = await getDataStore();
      const counts = await store.getCounts();
      const totalRecords = Object.values(counts).reduce((sum, n) => sum + n, 0);
      res.status(200).json({
        status: 'ok',
        engine: store.mode === 'mongodb' ? 'MongoDB (MongoClient)' : 'In-Memory Mongo-Compatible Store',
        database: store.dbName,
        categories: counts,
        totalRecords,
        defaultLimit: 30,
      });
    } catch (error) {
      console.error('[api/stats] error:', error);
      res.status(500).json({ message: 'Failed to retrieve API statistics.' });
    }
  });

  // Product categories helper endpoint
  router.get('/products/categories', async (_req: Request, res: Response) => {
    try {
      const store = await getDataStore();
      const { items } = await store.findMany('products', { limit: 0 });
      const categories = Array.from(
        new Set(items.map((p) => (typeof p.category === 'string' ? p.category : '')).filter(Boolean))
      );
      res.status(200).json(categories);
    } catch (error) {
      console.error('[api/products/categories] error:', error);
      res.status(500).json({ message: 'Failed to retrieve product categories.' });
    }
  });

  // Resource Search: GET /api/:resource/search?q=...
  router.get('/:resource/search', async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const q = typeof req.query.q === 'string' ? req.query.q : '';
      const limit = parseNonNegativeInt(req.query.limit, 30, 100);
      const skip = parseNonNegativeInt(req.query.skip, 0, 10000);
      if (limit === null || skip === null) {
        res.status(400).json({ message: 'Invalid pagination parameters. "limit" and "skip" must be non-negative integers.' });
        return;
      }

      const select = typeof req.query.select === 'string' ? req.query.select : undefined;
      const store = await getDataStore();
      const { items, total } = await store.findMany(resourceParam, {
        skip,
        limit,
        searchQuery: q,
      });

      const projected = items.map((doc) => applySelect(doc, select));
      res.status(200).json({
        [resourceParam]: projected,
        total,
        skip,
        limit: limit === 0 ? total : limit,
      });
    } catch (error) {
      console.error('[api/:resource/search] error:', error);
      res.status(500).json({ message: 'Internal server error while searching records.' });
    }
  });

  // List resource: GET /api/:resource
  router.get('/:resource', async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const limit = parseNonNegativeInt(req.query.limit, 30, 100);
      const skip = parseNonNegativeInt(req.query.skip, 0, 10000);
      if (limit === null || skip === null) {
        res.status(400).json({ message: 'Invalid pagination parameters. "limit" and "skip" must be non-negative integers.' });
        return;
      }

      const sortBy = typeof req.query.sortBy === 'string' ? req.query.sortBy : undefined;
      const order = req.query.order === 'desc' ? 'desc' : 'asc';
      const searchQuery = typeof req.query.q === 'string' ? req.query.q : undefined;
      const select = typeof req.query.select === 'string' ? req.query.select : undefined;

      const store = await getDataStore();
      const { items, total } = await store.findMany(resourceParam, {
        skip,
        limit,
        sortBy,
        order,
        searchQuery,
      });

      const projected = items.map((doc) => applySelect(doc, select));
      res.status(200).json({
        [resourceParam]: projected,
        total,
        skip,
        limit: limit === 0 ? total : limit,
      });
    } catch (error) {
      console.error('[api/:resource] GET error:', error);
      res.status(500).json({ message: 'Internal server error while fetching records.' });
    }
  });

  // Single resource: GET /api/:resource/:id
  router.get('/:resource/:id', async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      const rawId = req.params.id;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const store = await getDataStore();
      const { item, invalidId } = await store.findById(resourceParam, rawId);

      if (invalidId) {
        res.status(400).json({
          message: `Invalid ID format "${rawId}". Provide a positive integer ID or a 24-character MongoDB ObjectId.`,
        });
        return;
      }
      if (!item) {
        res.status(404).json({
          message: `${resourceParam.slice(0, -1)} with id "${rawId}" was not found.`,
        });
        return;
      }

      const select = typeof req.query.select === 'string' ? req.query.select : undefined;
      res.status(200).json(applySelect(item, select));
    } catch (error) {
      console.error('[api/:resource/:id] GET error:', error);
      res.status(500).json({ message: 'Internal server error while retrieving document.' });
    }
  });

  // Create resource: POST /api/:resource
  router.post('/:resource', async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const cleanPayload = sanitizePlainObject(req.body);
      const validationError = validateCreatePayload(resourceParam, cleanPayload);
      if (validationError) {
        res.status(400).json({ message: validationError });
        return;
      }

      const store = await getDataStore();
      const created = await store.insertOne(resourceParam, cleanPayload);
      res.status(201).json(created);
    } catch (error) {
      console.error('[api/:resource] POST error:', error);
      res.status(500).json({ message: 'Internal server error while creating document.' });
    }
  });

  // Update resource: PUT & PATCH /api/:resource/:id
  const handleUpdate = async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      const rawId = req.params.id;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const cleanPayload = sanitizePlainObject(req.body);
      if (Object.keys(cleanPayload).length === 0) {
        res.status(400).json({ message: 'Update payload must be a non-empty JSON object.' });
        return;
      }

      const validationError = validateCreatePayload(resourceParam, cleanPayload);
      if (validationError) {
        res.status(400).json({ message: validationError });
        return;
      }

      const store = await getDataStore();
      const { item, invalidId } = await store.updateById(resourceParam, rawId, cleanPayload);

      if (invalidId) {
        res.status(400).json({
          message: `Invalid ID format "${rawId}". Provide a positive integer ID or a 24-character MongoDB ObjectId.`,
        });
        return;
      }
      if (!item) {
        res.status(404).json({
          message: `${resourceParam.slice(0, -1)} with id "${rawId}" was not found.`,
        });
        return;
      }

      res.status(200).json(item);
    } catch (error) {
      console.error('[api/:resource/:id] UPDATE error:', error);
      res.status(500).json({ message: 'Internal server error while updating document.' });
    }
  };

  router.put('/:resource/:id', handleUpdate);
  router.patch('/:resource/:id', handleUpdate);

  // Delete resource: DELETE /api/:resource/:id
  router.delete('/:resource/:id', async (req: Request, res: Response) => {
    try {
      const resourceParam = req.params.resource;
      const rawId = req.params.id;
      if (!isValidResource(resourceParam)) {
        res.status(404).json({ message: `Resource "${resourceParam}" not found.` });
        return;
      }

      const store = await getDataStore();
      const { item, invalidId } = await store.deleteById(resourceParam, rawId);

      if (invalidId) {
        res.status(400).json({
          message: `Invalid ID format "${rawId}". Provide a positive integer ID or a 24-character MongoDB ObjectId.`,
        });
        return;
      }
      if (!item) {
        res.status(404).json({
          message: `${resourceParam.slice(0, -1)} with id "${rawId}" was not found.`,
        });
        return;
      }

      res.status(200).json({
        ...item,
        isDeleted: true,
        deletedOn: new Date().toISOString(),
      });
    } catch (error) {
      console.error('[api/:resource/:id] DELETE error:', error);
      res.status(500).json({ message: 'Internal server error while deleting document.' });
    }
  });

  return router;
}
