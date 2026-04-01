import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatRadioModule } from '@angular/material/radio';
import { Router, RouterModule } from '@angular/router';
import { StrikeSelectionService } from '../strike-selection';
import { LevelConfigService } from '../level-config.service';
import { MatIconModule } from '@angular/material/icon';

type LevelAssignments = { [symbolId: string]: string };

@Component({
  selector: 'app-strike-level-assigner',
  imports: [CommonModule, MatButtonModule, MatRadioModule, RouterModule, MatIconModule],
  templateUrl: './strike-level-assigner.html',
  styleUrls: ['./strike-level-assigner.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StrikeLevelAssigner {
  private strikeSelectionService = inject(StrikeSelectionService);
  private levelConfigService = inject(LevelConfigService);
  private router = inject(Router);

  public selectedStrikes = this.strikeSelectionService.selectedSymbols;
  public levels = ['S1', 'S2', 'S3', 'S4', 'S5', 'R1', 'R2', 'R3', 'R4', 'R5'];
  public assignments = signal<LevelAssignments>({});

  public usedLevels = computed(() => {
    const assignedLevels = Object.values(this.assignments());
    return new Set(assignedLevels);
  });

  public isConfigurationValid = computed(() => {
    const assignedValues = Object.values(this.assignments());
    const selectedCount = this.selectedStrikes().length;

    const allAssigned = assignedValues.length === selectedCount;
    const uniqueLevels = new Set(assignedValues).size === assignedValues.length;

    return selectedCount > 0 && allAssigned && uniqueLevels;
  });

  constructor() {
    const initialAssignments: LevelAssignments = {};
    for (const strike of this.selectedStrikes()) {
      const config = this.levelConfigService.getStrikeLevel(String(strike.symbol_id));
      if (config) {
        initialAssignments[strike.symbol_id] = config.level;
      }
    }
    this.assignments.set(initialAssignments);
  }

  assignLevel(symbolId: number, level: string): void {
    this.assignments.update(current => ({
      ...current,
      [symbolId]: level,
    }));
  }

  clearAssignment(symbolId: number): void {
    this.assignments.update(current => {
      const newAssignments = { ...current };
      delete newAssignments[symbolId];
      return newAssignments;
    });
  }

  clearAllAssignments(): void {
    this.assignments.set({});
  }

  saveConfiguration(): void {
    if (!this.isConfigurationValid()) {
      console.error('Attempted to save an invalid configuration.');
      return;
    }
    this.levelConfigService.saveStrikeLevelAssignments(this.assignments());
    this.router.navigate(['/dashboard']);
  }
}
