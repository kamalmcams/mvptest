import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Router } from '@angular/router';
import { LevelConfig, LevelConfigService } from '../level-config.service';
import { SrLevelSetupComponent } from '../sr-level-setup/sr-level-setup';
import { StrikeSelectionService } from '../strike-selection';
import { Symbol } from '../model/symbol';

@Component({
  selector: 'app-supportandresistancesetup',
  imports: [
    CommonModule,
    MatListModule,
    SrLevelSetupComponent,
  ],
  templateUrl: './supportandresistancesetup.html',
  styleUrl: './supportandresistancesetup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportandresistancesetupComponent {
  private readonly router = inject(Router);
  public readonly levelConfigService = inject(LevelConfigService);
  public readonly strikeSelectionService = inject(StrikeSelectionService);

  // Signal to track the currently selected strike for editing
  public selectedStrike = signal<Symbol | null>(null);

  constructor() {
    // Automatically select the first strike in the list if it exists
    const strikes = this.strikeSelectionService.selectedSymbols();
    if (strikes.length > 0) {
      this.selectStrike(strikes[0]);
    }
  }

  /**
   * Helper method to be used in the template for type conversion.
   * @param symbolId The number to convert.
   * @returns The number as a string.
   */
  public getStrikeIdAsString(symbolId: number): string {
    return String(symbolId);
  }

  /**
   * Sets the clicked strike as the currently active one for editing.
   * @param strike The symbol to be edited.
   */
  selectStrike(strike: Symbol) {
    this.selectedStrike.set(strike);
  }

  /**
   * Handles the level changes from the sr-level-setup component
   * and saves them against the currently selected strike's ID.
   * @param newLevels The new partial level configuration.
   */
  onLevelsChanged(newLevels: Partial<LevelConfig>) {
    const currentStrike = this.selectedStrike();
    if (currentStrike) {
      this.levelConfigService.updateLevelsForStrike(this.getStrikeIdAsString(currentStrike.symbol_id), newLevels);
    }
  }

  /**
   * Navigates to the dashboard.
   */
  finish() {
    this.router.navigate(['/dashboard']);
  }
}
