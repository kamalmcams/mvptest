import { isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, effect, inject, signal } from '@angular/core';

// --- DEPRECATED --- //
export interface LevelConfig {
  support: number[];
  resistance: number[];
}
const INITIAL_STRIKE_CONFIG: LevelConfig = { support: [], resistance: [] };
// --- END DEPRECATED --- //

// New interface for direct strike-to-level assignment
export interface StrikeLevel {
  level: string; // e.g., 'S1', 'R3'
}

type LevelAssignments = { [symbolId: string]: string };

@Injectable({
  providedIn: 'root',
})
export class LevelConfigService {
  private readonly platformId = inject(PLATFORM_ID);

  // A map to hold the direct assignment of a strike to a level (S1, R1, etc.)
  public readonly strikeLevelAssignments = signal<Map<string, StrikeLevel>>(new Map());

  // Deprecated state - can be removed later
  private readonly strikeLevelConfigs = signal<Map<string, LevelConfig>>(new Map());

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      this.loadFromLocalStorage();
    }

    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        try {
          const serializedAssignments = JSON.stringify(Array.from(this.strikeLevelAssignments().entries()));
          localStorage.setItem('strikeLevelAssignments', serializedAssignments);

          // Deprecated persistence
          const serializedConfigs = JSON.stringify(Array.from(this.strikeLevelConfigs().entries()));
          localStorage.setItem('strikeLevelConfigs', serializedConfigs);
        } catch (e) {
          console.error('Error writing to localStorage', e);
        }
      }
    });
  }

  // --- NEW METHODS --- //

  /**
   * Retrieves the assigned S/R level for a single strike.
   * @param strikeId The unique symbol_id for the strike.
   * @returns The strike's level assignment or undefined if not set.
   */
  public getStrikeLevel(strikeId: string): StrikeLevel | undefined {
    return this.strikeLevelAssignments().get(strikeId);
  }

  /**
   * Saves the complete set of strike-to-level assignments from the UI.
   * @param assignments An object mapping symbol_id to the assigned level string ('S1', 'R2', etc.).
   */
  public saveStrikeLevelAssignments(assignments: LevelAssignments): void {
    this.strikeLevelAssignments.update(currentMap => {
      currentMap.clear(); // Clear existing assignments
      for (const [strikeId, level] of Object.entries(assignments)) {
        currentMap.set(strikeId, { level });
      }
      return new Map(currentMap);
    });
  }


  // --- DEPRECATED METHODS --- //

  public getLevelsForStrike(strikeId: string): LevelConfig {
    return this.strikeLevelConfigs().get(strikeId) ?? { ...INITIAL_STRIKE_CONFIG };
  }

  public updateLevelsForStrike(strikeId: string, newLevels: Partial<LevelConfig>) {
    this.strikeLevelConfigs.update(currentMap => {
      const existingConfig = currentMap.get(strikeId) ?? { ...INITIAL_STRIKE_CONFIG };
      const updatedConfig = { ...existingConfig, ...newLevels };
      currentMap.set(strikeId, updatedConfig);
      return new Map(currentMap);
    });
  }

  // --- GENERAL METHODS --- //

  public reset() {
    this.strikeLevelAssignments.set(new Map());
    this.strikeLevelConfigs.set(new Map());
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('strikeLevelAssignments');
      localStorage.removeItem('strikeLevelConfigs');
    }
  }

  private loadFromLocalStorage() {
    try {
      // Load new assignments
      const savedAssignments = localStorage.getItem('strikeLevelAssignments');
      if (savedAssignments) {
        this.strikeLevelAssignments.set(new Map(JSON.parse(savedAssignments)));
      }

      // Load deprecated configs
      const savedConfigs = localStorage.getItem('strikeLevelConfigs');
      if (savedConfigs) {
        this.strikeLevelConfigs.set(new Map(JSON.parse(savedConfigs)));
      }

    } catch (e) {
      console.error('Error reading from localStorage', e);
      // Clear potentially corrupted data
      localStorage.removeItem('strikeLevelAssignments');
      localStorage.removeItem('strikeLevelConfigs');
    }
  }
}
