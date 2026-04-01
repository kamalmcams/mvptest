import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FyersService } from '../fyers.service';
import { FyersHoldingsResponse } from '../model/fyers.types';

@Component({
  selector: 'app-holdings',
  templateUrl: './holdings.html',
  styleUrls: ['./holdings.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatTableModule, MatCardModule, MatProgressSpinnerModule]
})
export class HoldingsComponent {
  private fyersService = inject(FyersService);

  public holdings = signal<FyersHoldingsResponse | null>(null);
  public isLoading = signal<boolean>(true);
  public displayedColumns: string[] = ['symbol', 'quantity', 'ltp', 'costPrice', 'pl'];

  constructor() {
    this.fyersService.getHoldings().subscribe(response => {
      this.holdings.set(response);
      this.isLoading.set(false);
    });
  }
}
