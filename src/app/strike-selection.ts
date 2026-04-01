import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';
import { Symbol } from './model/symbol';

const SELECTED_SYMBOLS_STORAGE_KEY = 'selectedSymbols';

@Injectable({
  providedIn: 'root',
})
export class StrikeSelectionService {
  private readonly platformId = inject(PLATFORM_ID);

  readonly selectedSymbols = signal<Symbol[]>([]);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      try {
        const savedSymbols = localStorage.getItem(SELECTED_SYMBOLS_STORAGE_KEY);
        if (savedSymbols) {
          this.selectedSymbols.set(JSON.parse(savedSymbols));
        }
      } catch (e) {
        console.error('Error reading selected symbols from localStorage', e);
        localStorage.removeItem(SELECTED_SYMBOLS_STORAGE_KEY);
      }
    }

    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        try {
          const symbols = this.selectedSymbols();
          localStorage.setItem(SELECTED_SYMBOLS_STORAGE_KEY, JSON.stringify(symbols));
        } catch (e) {
          console.error('Error writing selected symbols to localStorage', e);
        }
      }
    });
  }

  getSelection(): Symbol[] {
    return this.selectedSymbols();
  }

  toggleSymbol(symbol: Symbol): void {
    this.selectedSymbols.update((symbols) => {
      const index = symbols.findIndex((s) => s.symbol_id === symbol.symbol_id);
      if (index > -1) {
        return [...symbols.slice(0, index), ...symbols.slice(index + 1)];
      } else {
        return [...symbols, symbol];
      }
    });
  }

  clearSelection(): void {
    this.selectedSymbols.set([]);
  }
}
