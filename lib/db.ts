import Database from 'better-sqlite3';
import path from 'path';

let db: Database.Database | null = null;

export interface Car {
  id?: number;
  carname: string;
  carbrand: string;
  carmodel: string;
  carprice: string;
}

export function getDatabase() {
  if (!db) {
    const dbPath = path.join(process.cwd(), 'carsweb.db');
    db = new Database(dbPath);
    
    // Create table if not exists
    db.exec(`
      CREATE TABLE IF NOT EXISTS tbcarsweb (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        carname TEXT NOT NULL,
        carbrand TEXT NOT NULL,
        carmodel TEXT NOT NULL,
        carprice TEXT NOT NULL
      )
    `);
  }
  return db;
}

// CRUD Operations
export const carDB = {
  // CREATE
  create: (car: Car) => {
    const db = getDatabase();
    const stmt = db.prepare(`
      INSERT INTO tbcarsweb (carname, carbrand, carmodel, carprice)
      VALUES (?, ?, ?, ?)
    `);
    const result = stmt.run(car.carname, car.carbrand, car.carmodel, car.carprice);
    return { id: result.lastInsertRowid, ...car };
  },

  // READ ALL
  getAll: (): Car[] => {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM tbcarsweb ORDER BY id DESC');
    return stmt.all() as Car[];
  },

  // READ ONE
  getById: (id: number): Car | undefined => {
    const db = getDatabase();
    const stmt = db.prepare('SELECT * FROM tbcarsweb WHERE id = ?');
    return stmt.get(id) as Car | undefined;
  },

  // UPDATE
  update: (id: number, car: Car) => {
    const db = getDatabase();
    const stmt = db.prepare(`
      UPDATE tbcarsweb 
      SET carname = ?, carbrand = ?, carmodel = ?, carprice = ?
      WHERE id = ?
    `);
    stmt.run(car.carname, car.carbrand, car.carmodel, car.carprice, id);
    return { id, ...car };
  },

  // DELETE
  delete: (id: number) => {
    const db = getDatabase();
    const stmt = db.prepare('DELETE FROM tbcarsweb WHERE id = ?');
    stmt.run(id);
    return { success: true };
  },

  // SEARCH
  search: (keyword: string): Car[] => {
    const db = getDatabase();
    const searchPattern = `%${keyword}%`;
    const stmt = db.prepare(`
      SELECT * FROM tbcarsweb 
      WHERE carname LIKE ? 
         OR carbrand LIKE ? 
         OR carmodel LIKE ? 
         OR carprice LIKE ?
      ORDER BY id DESC
    `);
    return stmt.all(searchPattern, searchPattern, searchPattern, searchPattern) as Car[];
  }
};

export default carDB;