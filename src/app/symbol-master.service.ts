
import { Injectable, inject, signal } from '@angular/core';
import { IndexedDBService } from './indexed-db.service';
import { Symbol } from './model/symbol';

const SYMBOL_MASTER_URLS = {
  // NSE_CD_sym_master: 'https://public.fyers.in/sym_details/NSE_CD_sym_master.json',
  // NSE_FO_sym_master: 'https://public.fyers.in/sym_details/NSE_FO_sym_master.json',
  // NSE_COM_sym_master: 'https://public.fyers.in/sym_details/NSE_COM_sym_master.json',
  // NSE_CM_sym_master: 'https://public.fyers.in/sym_details/NSE_CM_sym_master.json',
  BSE_CM_sym_master: 'https://public.fyers.in/sym_details/BSE_CM_sym_master.json',
  BSE_FO_sym_master: 'https://public.fyers.in/sym_details/BSE_FO_sym_master.json',
  // MCX_COM_sym_master: 'https://public.fyers.in/sym_details/MCX_COM_sym_master.json'
};

const LAST_SYNC_KEY = 'lastSymbolMasterSync';
const ONE_DAY = 24 * 60 * 60 * 1000; // 24 hours in milliseconds

@Injectable({
  providedIn: 'root'
})
export class SymbolMasterService {
  private indexedDBService = inject(IndexedDBService);
  private worker: Worker | null = null;
  public isSyncing = signal(false);
  private storesSynced: Record<string, boolean> = {};

  constructor() {
    this.syncData();
  }

  public forceSyncData(): void {
    if (this.isSyncing()) {
      console.log('Sync already in progress.');
      return;
    }
    console.log('Forcing data re-sync...');
    localStorage.removeItem(LAST_SYNC_KEY);
    this.syncData();
  }

  private async syncData(): Promise<void> {
    const lastSync = localStorage.getItem(LAST_SYNC_KEY);
    const now = new Date().getTime();

    if (lastSync && (now - parseInt(lastSync, 10)) < ONE_DAY) {
      console.log('Symbol master data is up to date.');
      return;
    }

    this.isSyncing.set(true);
    console.log('Syncing symbol master data...');

    if (typeof Worker !== 'undefined') {
      this.worker = new Worker(new URL('./symbol-master.worker.ts', import.meta.url), { type: 'module' });

      this.worker.onmessage = async ({ data }) => {
        const { storeName, symbols, error } = data;
        if (error) {
          console.error(`Error from worker for ${storeName}:`, error);
          this.storesSynced[storeName] = true; 
        } else if (symbols && Array.isArray(symbols)) {
          console.log(`Received ${symbols.length} symbols for ${storeName}`);
          await this.indexedDBService.addSymbols(storeName, symbols);
          console.log(`Successfully stored symbols for ${storeName}`);
          this.storesSynced[storeName] = true;
        } else {
          console.error(`Received invalid or empty symbols for ${storeName}`);
          this.storesSynced[storeName] = true;
        }

        const allStoresSynced = Object.keys(SYMBOL_MASTER_URLS).every(key => this.storesSynced[key]);
        if (allStoresSynced) {
          localStorage.setItem(LAST_SYNC_KEY, now.toString());
          console.log('All symbol master data synced successfully.');
          this.isSyncing.set(false);
          if (this.worker) {
            this.worker.terminate();
            this.worker = null;
          }
        }
      };

      Object.entries(SYMBOL_MASTER_URLS).forEach(([storeName, url]) => {
        this.storesSynced[storeName] = false;
        this.worker?.postMessage({ storeName, url });
      });

    } else {
      console.error('Web Workers are not supported in this environment.');
      this.isSyncing.set(false);
    }
  }

  public searchSymbols(storeName: string, query: string): Promise<Symbol[]> {
    return this.indexedDBService.searchSymbols(storeName, query);
  }

  public findSymbolsByName(storeName: string, symbolName: string): Promise<Symbol[]> {
    return this.indexedDBService.findSymbolsByName(storeName, symbolName);
  }
}
