import { Injectable, signal } from '@angular/core';

export interface TradeSetup {
  index: string;
  support: number;
  resistance: number;
}

@Injectable({
  providedIn: 'root',
})
export class TradeSetupService {
  private tradeSetup = signal<TradeSetup | null>(null);

  currentSetup = this.tradeSetup.asReadonly();

  updateSetup(setup: TradeSetup) {
    this.tradeSetup.set(setup);
  }
}
