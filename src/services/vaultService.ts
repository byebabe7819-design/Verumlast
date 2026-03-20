/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { openDB, IDBPDatabase } from 'idb';
import { VaultEntry } from '../types';

const DB_NAME = 'VerumOmnisVault';
const STORE_NAME = 'evidence';

let dbPromise: Promise<IDBPDatabase>;

function getDB() {
  if (!dbPromise) {
    dbPromise = openDB(DB_NAME, 1, {
      upgrade(db) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      },
    });
  }
  return dbPromise;
}

export async function saveToVault(entry: VaultEntry): Promise<void> {
  const db = await getDB();
  await db.put(STORE_NAME, entry);
}

export async function getAllFromVault(): Promise<VaultEntry[]> {
  const db = await getDB();
  return db.getAll(STORE_NAME);
}

export async function getFromVault(id: string): Promise<VaultEntry | undefined> {
  const db = await getDB();
  return db.get(STORE_NAME, id);
}

export async function deleteFromVault(id: string): Promise<void> {
  const db = await getDB();
  await db.delete(STORE_NAME, id);
}
