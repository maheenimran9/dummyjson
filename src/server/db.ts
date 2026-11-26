import { MongoClient, ObjectId } from 'mongodb';
import type { Collection, Db, Document, Filter } from 'mongodb';
import { SEED_POSTS, SEED_PRODUCTS, SEED_RECIPES, SEED_USERS } from './seedData.ts';

export type ResourceName = 'posts' | 'products' | 'users' | 'recipes';

export interface StoredRecord {
  _id: string | ObjectId;
  id: number;
  [key: string]: unknown;
}

export interface FindOptions {
  skip?: number;
  limit?: number;
  sortBy?: string;
  order?: 'asc' | 'desc';
  searchQuery?: string;
}

export interface DataStore {
  mode: 'mongodb' | 'memory';
  dbName: string;
  findMany(resource: ResourceName, options: FindOptions): Promise<{ items: StoredRecord[]; total: number }>;
  findById(resource: ResourceName, rawId: string): Promise<{ item: StoredRecord | null; invalidId: boolean }>;
  insertOne(resource: ResourceName, payload: Record<string, unknown>): Promise<StoredRecord>;
  updateById(
    resource: ResourceName,
    rawId: string,
    payload: Record<string, unknown>
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }>;
  deleteById(
    resource: ResourceName,
    rawId: string
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }>;
  getCounts(): Promise<Record<ResourceName, number>>;
}

function getSeedForResource(resource: ResourceName): Record<string, unknown>[] {
  switch (resource) {
    case 'posts':
      return SEED_POSTS.map((item) => ({ ...item }));
    case 'products':
      return SEED_PRODUCTS.map((item) => ({ ...item }));
    case 'users':
      return SEED_USERS.map((item) => ({ ...item }));
    case 'recipes':
      return SEED_RECIPES.map((item) => ({ ...item }));
  }
}

export function sanitizePlainObject(input: unknown): Record<string, unknown> {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return {};
  }
  const clean: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(input as Record<string, unknown>)) {
    // Strip MongoDB operator keys and prototype pollution vectors
    if (key.startsWith('$') || key === '__proto__' || key === 'constructor' || key === 'prototype') {
      continue;
    }
    if (value && typeof value === 'object' && !Array.isArray(value)) {
      clean[key] = sanitizePlainObject(value);
    } else if (Array.isArray(value)) {
      clean[key] = value.map((v) => (v && typeof v === 'object' && !Array.isArray(v) ? sanitizePlainObject(v) : v));
    } else {
      clean[key] = value;
    }
  }
  return clean;
}

function matchesSearch(doc: Record<string, unknown>, query: string): boolean {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const haystacks: string[] = [];
  for (const field of ['title', 'body', 'description', 'name', 'firstName', 'lastName', 'email', 'username', 'category', 'cuisine', 'brand']) {
    const val = doc[field];
    if (typeof val === 'string') {
      haystacks.push(val.toLowerCase());
    }
  }
  if (Array.isArray(doc.tags)) {
    for (const tag of doc.tags) {
      if (typeof tag === 'string') haystacks.push(tag.toLowerCase());
    }
  }
  return haystacks.some((s) => s.includes(q));
}

function parseLookupId(rawId: string): { kind: 'objectId'; value: ObjectId } | { kind: 'numeric'; value: number } | { kind: 'invalid' } {
  const trimmed = rawId.trim();
  if (/^\d+$/.test(trimmed)) {
    const num = Number(trimmed);
    if (Number.isSafeInteger(num) && num > 0) {
      return { kind: 'numeric', value: num };
    }
    return { kind: 'invalid' };
  }
  if (ObjectId.isValid(trimmed) && /^[a-fA-F0-9]{24}$/.test(trimmed)) {
    return { kind: 'objectId', value: new ObjectId(trimmed) };
  }
  return { kind: 'invalid' };
}

class MemoryDataStore implements DataStore {
  public readonly mode = 'memory' as const;
  public readonly dbName = 'in-memory-store';
  private collections: Record<ResourceName, StoredRecord[]>;

  constructor() {
    this.collections = {
      posts: SEED_POSTS.map((d) => ({ _id: new ObjectId().toHexString(), ...d })),
      products: SEED_PRODUCTS.map((d) => ({ _id: new ObjectId().toHexString(), ...d })),
      users: SEED_USERS.map((d) => ({ _id: new ObjectId().toHexString(), ...d })),
      recipes: SEED_RECIPES.map((d) => ({ _id: new ObjectId().toHexString(), ...d })),
    };
  }

  async findMany(resource: ResourceName, options: FindOptions): Promise<{ items: StoredRecord[]; total: number }> {
    let list = [...this.collections[resource]];

    if (options.searchQuery) {
      list = list.filter((doc) => matchesSearch(doc, options.searchQuery!));
    }

    if (options.sortBy) {
      const sortKey = options.sortBy;
      const dir = options.order === 'desc' ? -1 : 1;
      list.sort((a, b) => {
        const av = a[sortKey];
        const bv = b[sortKey];
        if (typeof av === 'number' && typeof bv === 'number') {
          return (av - bv) * dir;
        }
        return String(av ?? '').localeCompare(String(bv ?? '')) * dir;
      });
    }

    const total = list.length;
    const skip = Math.max(0, options.skip ?? 0);
    const limit = options.limit === 0 ? total : Math.max(1, options.limit ?? 30);
    const items = list.slice(skip, skip + limit).map((item) => ({ ...item }));
    return { items, total };
  }

  async findById(resource: ResourceName, rawId: string): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const list = this.collections[resource];
    const found = list.find((doc) =>
      parsed.kind === 'numeric' ? doc.id === parsed.value : String(doc._id) === parsed.value.toHexString()
    );
    return { item: found ? { ...found } : null, invalidId: false };
  }

  async insertOne(resource: ResourceName, payload: Record<string, unknown>): Promise<StoredRecord> {
    const clean = sanitizePlainObject(payload);
    delete clean._id;
    const list = this.collections[resource];
    const maxId = list.reduce((max, item) => (typeof item.id === 'number' && item.id > max ? item.id : max), 0);
    const nextId = maxId + 1;
    const record: StoredRecord = {
      ...clean,
      _id: new ObjectId().toHexString(),
      id: nextId,
    };
    list.push(record);
    return { ...record };
  }

  async updateById(
    resource: ResourceName,
    rawId: string,
    payload: Record<string, unknown>
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const list = this.collections[resource];
    const index = list.findIndex((doc) =>
      parsed.kind === 'numeric' ? doc.id === parsed.value : String(doc._id) === parsed.value.toHexString()
    );
    if (index === -1) {
      return { item: null, invalidId: false };
    }
    const clean = sanitizePlainObject(payload);
    delete clean._id;
    delete clean.id;
    const updated: StoredRecord = {
      ...list[index],
      ...clean,
    };
    list[index] = updated;
    return { item: { ...updated }, invalidId: false };
  }

  async deleteById(
    resource: ResourceName,
    rawId: string
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const list = this.collections[resource];
    const index = list.findIndex((doc) =>
      parsed.kind === 'numeric' ? doc.id === parsed.value : String(doc._id) === parsed.value.toHexString()
    );
    if (index === -1) {
      return { item: null, invalidId: false };
    }
    const [removed] = list.splice(index, 1);
    return { item: { ...removed }, invalidId: false };
  }

  async getCounts(): Promise<Record<ResourceName, number>> {
    return {
      posts: this.collections.posts.length,
      products: this.collections.products.length,
      users: this.collections.users.length,
      recipes: this.collections.recipes.length,
    };
  }
}

class MongoDataStore implements DataStore {
  public readonly mode = 'mongodb' as const;
  public readonly dbName: string;
  private db: Db;

  constructor(db: Db, dbName: string) {
    this.db = db;
    this.dbName = dbName;
  }

  private col(resource: ResourceName): Collection<Document> {
    return this.db.collection(resource);
  }

  async seedIfEmpty(): Promise<void> {
    const resources: ResourceName[] = ['posts', 'products', 'users', 'recipes'];
    for (const resource of resources) {
      const collection = this.col(resource);
      const count = await collection.countDocuments();
      if (count === 0) {
        const docs = getSeedForResource(resource);
        if (docs.length > 0) {
          await collection.insertMany(docs);
        }
      }
    }
  }

  async findMany(resource: ResourceName, options: FindOptions): Promise<{ items: StoredRecord[]; total: number }> {
    const collection = this.col(resource);
    const filter: Filter<Document> = {};

    if (options.searchQuery && options.searchQuery.trim().length > 0) {
      const escaped = options.searchQuery.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escaped, 'i');
      filter.$or = [
        { title: regex },
        { body: regex },
        { description: regex },
        { name: regex },
        { firstName: regex },
        { lastName: regex },
        { email: regex },
        { category: regex },
        { cuisine: regex },
        { brand: regex },
        { tags: regex },
      ];
    }

    const total = await collection.countDocuments(filter);
    const skip = Math.max(0, options.skip ?? 0);
    const limit = options.limit === 0 ? Math.max(total, 1) : Math.max(1, options.limit ?? 30);

    let cursor = collection.find(filter);
    if (options.sortBy) {
      const safeSortKey = options.sortBy.replace(/[^a-zA-Z0-9_.]/g, '');
      if (safeSortKey) {
        cursor = cursor.sort({ [safeSortKey]: options.order === 'desc' ? -1 : 1 });
      }
    } else {
      cursor = cursor.sort({ id: 1 });
    }

    const docs = await cursor.skip(skip).limit(limit).toArray();
    const items = docs.map((d) => ({
      ...d,
      _id: d._id instanceof ObjectId ? d._id.toHexString() : String(d._id),
      id: typeof d.id === 'number' ? d.id : 0,
    })) as StoredRecord[];

    return { items, total };
  }

  async findById(resource: ResourceName, rawId: string): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const query: Filter<Document> =
      parsed.kind === 'numeric' ? { id: parsed.value } : { _id: parsed.value };
    const doc = await this.col(resource).findOne(query);
    if (!doc) {
      return { item: null, invalidId: false };
    }
    return {
      item: {
        ...doc,
        _id: doc._id instanceof ObjectId ? doc._id.toHexString() : String(doc._id),
        id: typeof doc.id === 'number' ? doc.id : 0,
      } as StoredRecord,
      invalidId: false,
    };
  }

  async insertOne(resource: ResourceName, payload: Record<string, unknown>): Promise<StoredRecord> {
    const collection = this.col(resource);
    const clean = sanitizePlainObject(payload);
    delete clean._id;
    const last = await collection.find().sort({ id: -1 }).limit(1).toArray();
    const nextId = last.length > 0 && typeof last[0].id === 'number' ? last[0].id + 1 : 1;
    const docToInsert = { ...clean, id: nextId };
    const result = await collection.insertOne(docToInsert);
    return {
      ...docToInsert,
      _id: result.insertedId.toHexString(),
      id: nextId,
    };
  }

  async updateById(
    resource: ResourceName,
    rawId: string,
    payload: Record<string, unknown>
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const filter: Filter<Document> =
      parsed.kind === 'numeric' ? { id: parsed.value } : { _id: parsed.value };
    const clean = sanitizePlainObject(payload);
    delete clean._id;
    delete clean.id;

    const collection = this.col(resource);
    const updateResult = await collection.updateOne(filter, { $set: clean });
    if (updateResult.matchedCount === 0) {
      return { item: null, invalidId: false };
    }
    const updated = await collection.findOne(filter);
    if (!updated) {
      return { item: null, invalidId: false };
    }
    return {
      item: {
        ...updated,
        _id: updated._id instanceof ObjectId ? updated._id.toHexString() : String(updated._id),
        id: typeof updated.id === 'number' ? updated.id : 0,
      } as StoredRecord,
      invalidId: false,
    };
  }

  async deleteById(
    resource: ResourceName,
    rawId: string
  ): Promise<{ item: StoredRecord | null; invalidId: boolean }> {
    const parsed = parseLookupId(rawId);
    if (parsed.kind === 'invalid') {
      return { item: null, invalidId: true };
    }
    const filter: Filter<Document> =
      parsed.kind === 'numeric' ? { id: parsed.value } : { _id: parsed.value };
    const collection = this.col(resource);
    const existing = await collection.findOne(filter);
    if (!existing) {
      return { item: null, invalidId: false };
    }
    await collection.deleteOne(filter);
    return {
      item: {
        ...existing,
        _id: existing._id instanceof ObjectId ? existing._id.toHexString() : String(existing._id),
        id: typeof existing.id === 'number' ? existing.id : 0,
      } as StoredRecord,
      invalidId: false,
    };
  }

  async getCounts(): Promise<Record<ResourceName, number>> {
    const [posts, products, users, recipes] = await Promise.all([
      this.col('posts').countDocuments(),
      this.col('products').countDocuments(),
      this.col('users').countDocuments(),
      this.col('recipes').countDocuments(),
    ]);
    return { posts, products, users, recipes };
  }
}

let cachedStore: DataStore | null = null;
let mongoClient: MongoClient | null = null;

export async function getDataStore(): Promise<DataStore> {
  if (cachedStore) {
    return cachedStore;
  }

  const uri = process.env.MONGODB_URI?.trim();
  const dbName = process.env.MONGODB_DB_NAME?.trim() || 'dummyjson_clone';

  if (uri) {
    try {
      mongoClient = new MongoClient(uri, { serverSelectionTimeoutMS: 4000 });
      await mongoClient.connect();
      const db = mongoClient.db(dbName);
      const mongoStore = new MongoDataStore(db, dbName);
      await mongoStore.seedIfEmpty();
      cachedStore = mongoStore;
      console.log(`[db] Connected to MongoDB via MongoClient (db: ${dbName})`);
      return cachedStore;
    } catch (error) {
      console.warn(
        '[db] Could not connect to MONGODB_URI; falling back to seeded in-memory store:',
        error instanceof Error ? error.message : String(error)
      );
    }
  } else {
    console.log('[db] MONGODB_URI not set; running with seeded in-memory Mongo-compatible store');
  }

  cachedStore = new MemoryDataStore();
  return cachedStore;
}
