import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export type AdminItem = {
  id: string;
  title: string;
  description?: string;
  category?: string;
  status: "draft" | "published" | "archived";
  metadata?: Record<string, unknown>;
  createdAt: string;
  updatedAt: string;
};

type AdminDatabase = {
  items: AdminItem[];
};

const defaultDatabase: AdminDatabase = {
  items: []
};

function getDataFile() {
  return process.env.ADMIN_DATA_FILE || path.join(process.cwd(), "data", "admin-items.json");
}

async function ensureDataFile() {
  const file = getDataFile();
  await mkdir(path.dirname(file), { recursive: true });

  try {
    await readFile(file, "utf8");
  } catch {
    await writeFile(file, JSON.stringify(defaultDatabase, null, 2), "utf8");
  }

  return file;
}

export async function readDatabase(): Promise<AdminDatabase> {
  const file = await ensureDataFile();
  const raw = await readFile(file, "utf8");
  try {
    const parsed = JSON.parse(raw) as AdminDatabase;
    return {
      items: Array.isArray(parsed.items) ? parsed.items : []
    };
  } catch {
    return defaultDatabase;
  }
}

async function writeDatabase(database: AdminDatabase) {
  const file = await ensureDataFile();
  await writeFile(file, JSON.stringify(database, null, 2), "utf8");
}

export async function listItems() {
  const database = await readDatabase();
  return database.items.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}

export async function createItem(input: Partial<AdminItem>) {
  if (!input.title || typeof input.title !== "string") {
    throw new Error("title is required");
  }

  const now = new Date().toISOString();
  const item: AdminItem = {
    id: randomUUID(),
    title: input.title,
    description: input.description,
    category: input.category,
    status: input.status ?? "draft",
    metadata: input.metadata,
    createdAt: now,
    updatedAt: now
  };

  const database = await readDatabase();
  database.items.push(item);
  await writeDatabase(database);
  return item;
}

export async function getItem(id: string) {
  const database = await readDatabase();
  return database.items.find((item) => item.id === id) ?? null;
}

export async function updateItem(id: string, input: Partial<AdminItem>) {
  const database = await readDatabase();
  const index = database.items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  const current = database.items[index];
  const updated: AdminItem = {
    ...current,
    title: typeof input.title === "string" ? input.title : current.title,
    description: input.description ?? current.description,
    category: input.category ?? current.category,
    status: input.status ?? current.status,
    metadata: input.metadata ?? current.metadata,
    updatedAt: new Date().toISOString()
  };

  database.items[index] = updated;
  await writeDatabase(database);
  return updated;
}

export async function deleteItem(id: string) {
  const database = await readDatabase();
  const nextItems = database.items.filter((item) => item.id !== id);
  const deleted = nextItems.length !== database.items.length;

  if (deleted) {
    database.items = nextItems;
    await writeDatabase(database);
  }

  return deleted;
}
