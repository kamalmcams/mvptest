import { ChangeDetectionStrategy, Component, computed, inject, input, output, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CdkDragDrop, DragDropModule, transferArrayItem } from '@angular/cdk/drag-drop';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatMenuModule, MatMenuTrigger } from '@angular/material/menu';
import { LevelConfig } from '../level-config.service';
import { StrikeSelectionService } from '../strike-selection';
import { Symbol } from '../model/symbol';

@Component({
  selector: 'app-sr-level-setup',
  imports: [
    CommonModule,
    DragDropModule,
    MatCardModule,
    MatSnackBarModule,
    MatMenuModule,
  ],
  templateUrl: './sr-level-setup.html',
  styleUrl: './sr-level-setup.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SrLevelSetupComponent {
  private readonly snackBar = inject(MatSnackBar);
  readonly strikeSelectionService = inject(StrikeSelectionService);

  protected readonly availableStrikesListId = 'available-strikes-list';
  protected readonly supportListId = 'support-list';
  protected readonly resistanceListId = 'resistance-list';

  supportLevels = input.required<number[]>();
  resistanceLevels = input.required<number[]>();

  levelsChanged = output<Partial<LevelConfig>>();

  readonly availableStrikes = computed(() => {
    return this.strikeSelectionService.selectedSymbols();
  });

  readonly filteredAvailableStrikes = computed(() => {
    const support = this.supportLevels();
    const resistance = this.resistanceLevels();
    return this.availableStrikes().filter(strike => {
      const strikePrice = this.getStrikeFromSymbol(strike.company_name);
      if (strikePrice === null) return false;
      return !support.includes(strikePrice) && !resistance.includes(strikePrice);
    });
  });

  @ViewChild(MatMenuTrigger) contextMenu!: MatMenuTrigger;
  contextMenuPosition = { x: '0px', y: '0px' };

  // FIX: Relax the event type to CdkDragDrop<any> to resolve template type errors
  drop(event: CdkDragDrop<any>) {
    const previousContainerId = event.previousContainer.id;
    const currentContainerId = event.container.id;

    if (previousContainerId === currentContainerId) {
      return;
    }

    const item = event.item.data;
    let itemStrikePrice: number;

    if (typeof item === 'number') {
      itemStrikePrice = item;
    } else {
      const price = this.getStrikeFromSymbol((item as Symbol).company_name);
      if (price === null) {
        this.snackBar.open('Invalid strike format.', 'Dismiss', { duration: 2000 });
        return;
      }
      itemStrikePrice = price;
    }

    const newSupportLevels = [...this.supportLevels()];
    const newResistanceLevels = [...this.resistanceLevels()];

    if (currentContainerId === this.supportListId) {
      if (newSupportLevels.includes(itemStrikePrice)) {
        this.snackBar.open('This support level has already been added.', 'Dismiss', { duration: 2000 });
        return;
      }
      if (newResistanceLevels.length > 0 && itemStrikePrice >= Math.min(...newResistanceLevels)) {
        this.snackBar.open('A support level cannot be higher than any resistance level.', 'Dismiss', { duration: 3000 });
        return;
      }
      if (newSupportLevels.length >= 5) {
        this.snackBar.open('You can only add up to 5 support levels.', 'Dismiss', { duration: 2000 });
        return;
      }
    } else if (currentContainerId === this.resistanceListId) {
      if (newResistanceLevels.includes(itemStrikePrice)) {
        this.snackBar.open('This resistance level has already been added.', 'Dismiss', { duration: 2000 });
        return;
      }
      if (newSupportLevels.length > 0 && itemStrikePrice <= Math.max(...newSupportLevels)) {
        this.snackBar.open('A resistance level cannot be lower than any support level.', 'Dismiss', { duration: 3000 });
        return;
      }
      if (newResistanceLevels.length >= 5) {
        this.snackBar.open('You can only add up to 5 resistance levels.', 'Dismiss', { duration: 2000 });
        return;
      }
    }

    const targetArray = currentContainerId === this.supportListId ? newSupportLevels : newResistanceLevels;

    if (previousContainerId === this.availableStrikesListId) {
      targetArray.splice(event.currentIndex, 0, itemStrikePrice);
    } else {
      const sourceArray = previousContainerId === this.supportListId ? newSupportLevels : newResistanceLevels;
      // Since we are moving between the support and resistance lists, the item is a number.
      transferArrayItem(sourceArray, targetArray, event.previousIndex, event.currentIndex);
    }

    newSupportLevels.sort((a, b) => a - b);
    newResistanceLevels.sort((a, b) => b - a);

    this.levelsChanged.emit({
      support: newSupportLevels,
      resistance: newResistanceLevels,
    });
  }

  onContextMenu(event: MouseEvent, level: number, type: 'support' | 'resistance') {
    event.preventDefault();
    this.contextMenuPosition.x = event.clientX + 'px';
    this.contextMenuPosition.y = event.clientY + 'px';
    if (this.contextMenu) {
      this.contextMenu.menuData = { level, type };
      this.contextMenu.openMenu();
    }
  }

  deleteLevel(level: number, type: 'support' | 'resistance') {
    let newSupportLevels = [...this.supportLevels()];
    let newResistanceLevels = [...this.resistanceLevels()];

    if (type === 'support') {
      newSupportLevels = newSupportLevels.filter(l => l !== level);
    } else {
      newResistanceLevels = newResistanceLevels.filter(l => l !== level);
    }

    this.levelsChanged.emit({
      support: newSupportLevels,
      resistance: newResistanceLevels,
    });
  }

  private getStrikeFromSymbol(company_name: string): number | null {
    const parts = company_name.split(' ');
    const strikePart = parts.find(p => !isNaN(Number(p)) && p.length > 4);
    return strikePart ? parseInt(strikePart, 10) : null;
  }
}
