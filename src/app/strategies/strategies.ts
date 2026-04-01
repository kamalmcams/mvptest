import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';
import { LevelConfigService } from '../level-config.service';
import { MatCardModule } from '@angular/material/card';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-strategies',
  imports: [
    CommonModule,
    RouterLink,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatListModule,
  ],
  templateUrl: './strategies.html',
  styleUrl: './strategies.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class StrategiesComponent {
  // Make the service public to access its signals directly from the template
  public readonly levelConfigService = inject(LevelConfigService);

  /**
   * A computed signal that checks if a configuration has been set.
   * The presence of a selected index is the primary indicator.
   */
  public hasConfig = computed(() => !!this.levelConfigService.selectedIndex());

  /**
   * Resets the entire configuration by calling the service method.
   * The UI will react automatically because it's based on signals.
   */
  resetConfig(): void {
    this.levelConfigService.reset();
  }
}
