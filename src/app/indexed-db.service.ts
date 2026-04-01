
import { Injectable } from '@angular/core';
import { Symbol } from './model/symbol';

const DB_NAME = 'FyersSymbolMaster';
const DB_VERSION = 1;
const OBJECT_STORES = [
  'NSE_CD_sym_master',
  'NSE_FO_sym_master',
  'NSE_COM_sym_master',
  'NSE_CM_sym_master',
  'BSE_CM_sym_master',
  'BSE_FO_sym_master',
  'MCX_COM_sym_master'
];

@Injectable({
  providedIn: 'root'
})
export class IndexedDBService {
  private db: IDBDatabase | null = null;

  constructor() { }

  private openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      if (this.db) {
        resolve(this.db);
        return;
      }

      const request = indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = (event) => {
        const db = (event.target as IDBOpenDBRequest).result;
        OBJECT_STORES.forEach(storeName => {
          if (!db.objectStoreNames.contains(storeName)) {
            const store = db.createObjectStore(storeName, { keyPath: 'symbol_id' });
            store.createIndex('symbol_index', 'symbol', { unique: false });
          }
        });
      };

      request.onsuccess = (event) => {
        this.db = (event.target as IDBOpenDBRequest).result;
        resolve(this.db);
      };

      request.onerror = (event) => {
        console.error('IndexedDB error:', (event.target as IDBOpenDBRequest).error);
        reject((event.target as IDBOpenDBRequest).error);
      };
    });
  }

  public async addSymbols(storeName: string, symbols: Symbol[]): Promise<void> {
    const db = await this.openDB();
    const transaction = db.transaction(storeName, 'readwrite');
    const store = transaction.objectStore(storeName);
    symbols.forEach(symbol => {
      store.put(symbol);
    });
    return new Promise((resolve, reject) => {
      transaction.oncomplete = () => resolve();
      transaction.onerror = () => reject(transaction.error);
    });
  }

  public async searchSymbols(storeName: string, query: string): Promise<Symbol[]> {
    const db = await this.openDB();
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const index = store.index('symbol_index');
    const request = index.getAll(IDBKeyRange.bound(query, query + '\uffff'));

    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }

  public async findSymbolsByName(storeName: string, symbolName: string): Promise<Symbol[]> {
    const db = await this.openDB();
    const transaction = db.transaction(storeName, 'readonly');
    const store = transaction.objectStore(storeName);
    const index = store.index('symbol_index');
    const request = index.getAll(symbolName);

    return new Promise((resolve, reject) => {
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
}
