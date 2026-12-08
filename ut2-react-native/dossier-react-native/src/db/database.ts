// Acceso a la base de datos SQLite: aquí se abre y se preparan las operaciones con la base de datos.
import * as SQLite from 'expo-sqlite';
let promesa: Promise<SQLite.SQLiteDatabase> | null = null;
// Componente o función abrirDB: es el punto principal de esta parte del código.
export function abrirDB() {
  if (!promesa) promesa = (async () => {
    const db = await SQLite.openDatabaseAsync('dossier.db');
    await db.execAsync(`
      PRAGMA foreign_keys = ON;
      CREATE TABLE IF NOT EXISTS personas (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS categorias (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL UNIQUE);
      CREATE TABLE IF NOT EXISTS productos (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL, precio REAL NOT NULL, stock INTEGER NOT NULL DEFAULT 0, descontinuado INTEGER NOT NULL DEFAULT 0, categoria_id INTEGER REFERENCES categorias(id));
      CREATE TABLE IF NOT EXISTS propietarios (id INTEGER PRIMARY KEY AUTOINCREMENT, nombre TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS casas (referencia_catastral TEXT PRIMARY KEY, direccion TEXT NOT NULL);
      CREATE TABLE IF NOT EXISTS propietarios_casas (propietario_id INTEGER NOT NULL, casa_ref TEXT NOT NULL, PRIMARY KEY (propietario_id, casa_ref), FOREIGN KEY (propietario_id) REFERENCES propietarios(id), FOREIGN KEY (casa_ref) REFERENCES casas(referencia_catastral));
    `);
    const columnas = await db.getAllAsync<{ name: string }>('PRAGMA table_info(productos)');
    if (!columnas.some(c => c.name === 'categoria_id')) await db.execAsync('ALTER TABLE productos ADD COLUMN categoria_id INTEGER REFERENCES categorias(id)');
    return db;
  })();
  return promesa;
}
