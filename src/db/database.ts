import SQLite from 'react-native-sqlite-storage';

SQLite.enablePromise(true);

type Row = Record<string, any>;

interface RunResult {
  lastInsertRowId: number;
  rowsAffected: number;
}

interface Database {
  execAsync: (sql: string) => Promise<void>;
  getAllAsync: <T = Row>(sql: string, ...params: any[]) => Promise<T[]>;
  runAsync: (sql: string, ...params: any[]) => Promise<RunResult>;
}

let db: Database | null = null;

function wrapNativeDb(nativeDb: any): Database {
  return {
    execAsync: async (sql: string) => {
      await nativeDb.executeSql(sql);
    },
    getAllAsync: async <T = Row>(sql: string, ...params: any[]): Promise<T[]> => {
      const [results] = await nativeDb.executeSql(sql, params);
      const rows: T[] = [];
      for (let i = 0; i < results.rows.length; i++) {
        rows.push(results.rows.item(i) as T);
      }
      return rows;
    },
    runAsync: async (sql: string, ...params: any[]): Promise<RunResult> => {
      const [results] = await nativeDb.executeSql(sql, params);
      return {
        lastInsertRowId: results.insertId,
        rowsAffected: results.rowsAffected,
      };
    },
  };
}

export async function getDatabase(): Promise<Database> {
  if (db) return db;
  const nativeDb = await SQLite.openDatabase({
    name: 'arokya_shop.db',
    location: 'default',
  });
  await nativeDb.executeSql('PRAGMA journal_mode = WAL;');
  await nativeDb.executeSql('PRAGMA foreign_keys = ON;');
  db = wrapNativeDb(nativeDb);
  return db;
}

export async function withTransaction<T>(
  fn: (db: Database) => Promise<T>
): Promise<T> {
  const database = await getDatabase();
  try {
    await database.execAsync('BEGIN;');
    const result = await fn(database);
    await database.execAsync('COMMIT;');
    return result;
  } catch (error) {
    await database.execAsync('ROLLBACK;');
    throw error;
  }
}
