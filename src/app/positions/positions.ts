import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FyersService } from '../fyers.service';
import { FyersPositionsResponse } from '../model/fyers.types';

@Component({
  selector: 'app-positions',
  templateUrl: './positions.html',
  styleUrls: ['./positions.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatTableModule, MatCardModule, MatProgressSpinnerModule]
})
export class PositionsComponent {
  private fyersService = inject(FyersService);

  public positions = signal<FyersPositionsResponse | null>(null);
  public isLoading = signal<boolean>(true);
  public displayedColumns: string[] = ['symbol', 'netQty', 'avgPrice', 'ltp', 'pl'];

  constructor() {
    this.fyersService.getPositions().subscribe(response => {
      this.positions.set(response);
      this.isLoading.set(false);
    });
  }
}
