import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FyersService } from '../fyers.service';
import { FyersFundsResponse, FundLimit } from '../model/fyers.types';

@Component({
  selector: 'app-funds',
  templateUrl: './funds.html',
  styleUrls: ['./funds.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, MatListModule, MatCardModule, MatProgressSpinnerModule]
})
export class FundsComponent {
  private fyersService = inject(FyersService);

  public funds = signal<FyersFundsResponse | null>(null);
  public isLoading = signal<boolean>(true);

  public totalBalance = computed(() => this.findFundLimit('Total Balance'));
  public availableBalance = computed(() => this.findFundLimit('Available Balance'));
  public utilizedMargin = computed(() => this.findFundLimit('Utilised Margin'));

  constructor() {
    this.fyersService.getFunds().subscribe(response => {
      this.funds.set(response);
      this.isLoading.set(false);
    });
  }

  private findFundLimit(title: string): FundLimit | undefined {
    return this.funds()?.fund_limit.find(limit => limit.title === title);
  }
}
