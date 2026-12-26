import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";

const dataDir = path.join(process.cwd(), "data");
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const db = new DatabaseSync(path.join(dataDir, "aasra.db"));

db.exec(`
  CREATE TABLE IF NOT EXISTS donors (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT NOT NULL,
    city TEXT NOT NULL,
    language TEXT NOT NULL,
    memberSince TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS donations (
    id TEXT PRIMARY KEY,
    donorEmail TEXT NOT NULL DEFAULT '',
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    quantity INTEGER NOT NULL,
    condition TEXT NOT NULL,
    city TEXT NOT NULL,
    area TEXT NOT NULL,
    address TEXT NOT NULL,
    pickupDate TEXT NOT NULL,
    timeWindow TEXT NOT NULL,
    status TEXT NOT NULL,
    description TEXT NOT NULL,
    imageUrl TEXT NOT NULL DEFAULT '',
    timeline TEXT NOT NULL,
    createdAt TEXT NOT NULL
  );
`);

// Safely add donorEmail to existing databases created before this update
try {
  db.exec(`ALTER TABLE donations ADD COLUMN donorEmail TEXT NOT NULL DEFAULT ''`);
} catch {
  // Column already exists
}

// Safely add imageUrl to existing databases created before this update
try {
  db.exec(`ALTER TABLE donations ADD COLUMN imageUrl TEXT NOT NULL DEFAULT ''`);
} catch {
  // Column already exists
}

// Seed default donor profile if empty
const existingDonor = db.prepare("SELECT id FROM donors LIMIT 1").get();
if (!existingDonor) {
  db.prepare(`
    INSERT INTO donors (id, name, email, phone, city, language, memberSince)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `).run(
    "donor_default",
    "Ayesha Khan",
    "ayesha@example.com",
    "0300 1234567",
    "Lahore",
    "English + اردو",
    "2026"
  );
}

export default db;