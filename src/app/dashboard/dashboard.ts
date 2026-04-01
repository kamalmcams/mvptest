import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterModule } from '@angular/router';
import { LevelConfigService } from '../level-config.service';
import { StrikeSelectionService } from '../strike-selection';
import { Symbol } from '../model/symbol'; // Corrected import

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, MatButtonModule, MatIconModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardComponent {
  private levelConfigService = inject(LevelConfigService);
  private strikeSelectionService = inject(StrikeSelectionService);

  // Correctly get the selected symbols signal
  public selectedSymbols = this.strikeSelectionService.selectedSymbols; // Corrected property name

  // Get all assignments from the service
  private assignments = this.levelConfigService.strikeLevelAssignments;

  // Process assignments into a more usable format for the template
  public levels = computed(() => {
    const assignments = this.assignments();
    const allStrikes = this.selectedSymbols(); // Corrected property name

    const grouped: { [level: string]: Symbol[] } = {
      S1: [], S2: [], S3: [], S4: [], S5: [],
      R1: [], R2: [], R3: [], R4: [], R5: [],
    };

    assignments.forEach((value, strikeId) => {
      const strikeDetails = allStrikes.find((s) => String(s.symbol_id) === strikeId);
      if (strikeDetails && value.level && grouped[value.level]) {
        grouped[value.level].push(strikeDetails);
      }
    });

    return grouped;
  });

  // Computed property to check if there are no assignments
  public noLevelsAssigned = computed(() => {
    return this.assignments().size === 0;
  });

  public levelKeys = ['S1', 'S2', 'S3', 'S4', 'S5', 'R1', 'R2', 'R3', 'R4', 'R5'];
}
