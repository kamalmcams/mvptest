import { ChangeDetectionStrategy, Component, signal, inject, OnInit, computed } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatListModule } from '@angular/material/list';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { SymbolMasterService } from '../symbol-master.service';
import { StrikeSelectionService } from '../strike-selection';
import { Symbol } from '../model/symbol';
import { debounceTime, startWith } from 'rxjs/operators';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-sensex-search',
  templateUrl: './sensex-search.component.html',
  styleUrls: ['./sensex-search.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatListModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
    RouterLink
  ]
})
export class SensexSearchComponent implements OnInit {
  public symbolMasterService = inject(SymbolMasterService);
  public strikeSelectionService = inject(StrikeSelectionService);
  public sensexResults = signal<Symbol[]>([]);
  public isLoading = signal(false);
  public error = signal<string | null>(null);

  public searchControl = new FormControl('');
  private searchTerm = toSignal(this.searchControl.valueChanges.pipe(
    debounceTime(300),
    startWith('')
  ));

  private filteredResults = computed(() => {
    const term = this.searchTerm()?.toLowerCase() ?? '';
    if (!term) {
      return this.sensexResults();
    }
    return this.sensexResults().filter(s => s.company_name.toLowerCase().includes(term));
  });

  public ceResults = computed(() => this.filteredResults().filter(s => s.company_name.endsWith('CE')));
  public peResults = computed(() => this.filteredResults().filter(s => s.company_name.endsWith('PE')));

  public cePageSize = signal(10);
  public cePageIndex = signal(0);
  public paginatedCeResults = computed(() => {
    const results = this.ceResults();
    const start = this.cePageIndex() * this.cePageSize();
    const end = start + this.cePageSize();
    return results.slice(start, end);
  });

  public pePageSize = signal(10);
  public pePageIndex = signal(0);
  public paginatedPeResults = computed(() => {
    const results = this.peResults();
    const start = this.pePageIndex() * this.pePageSize();
    const end = start + this.pePageSize();
    return results.slice(start, end);
  });

  ngOnInit(): void {
    this.findSensex();
  }

  findSensex(): void {
    this.isLoading.set(true);
    this.error.set(null);
    this.sensexResults.set([]);

    this.symbolMasterService.findSymbolsByName('BSE_FO_sym_master', 'SENSEX')
      .then((results: Symbol[]) => {
        const sortedResults = this.sortSensexResults(results);
        this.sensexResults.set(sortedResults);

        if (results.length === 0) {
          console.warn('Could not find SENSEX symbol in BSE_FO_sym_master store.');
        }
      })
      .catch((err: any) => {
        console.error('Error searching for SENSEX:', err);
        this.error.set('Failed to search for the SENSEX symbol.');
      })
      .finally(() => {
        this.isLoading.set(false);
      });
  }
  
  handleCePageEvent(event: PageEvent): void {
    this.cePageIndex.set(event.pageIndex);
    this.cePageSize.set(event.pageSize);
  }

  handlePePageEvent(event: PageEvent): void {
    this.pePageIndex.set(event.pageIndex);
    this.pePageSize.set(event.pageSize);
  }

  onStrikeSelected(symbol: Symbol): void {
    this.strikeSelectionService.toggleSymbol(symbol);
  }

  isSelected(symbol: Symbol): boolean {
    return this.strikeSelectionService.selectedSymbols().some(s => s.symbol_id === symbol.symbol_id);
  }

  private getExpiryDateFromSymbol(company_name: string): Date | null {
    const parts = company_name.split(' ');
    if (parts.length < 4) return null;

    const day = parts[1];
    const month = parts[2];
    const year = `20${parts[3]}`;

    const dateString = `${day} ${month} ${year}`;
    const date = new Date(dateString);

    return isNaN(date.getTime()) ? null : date;
  }

  private getStrikeFromSymbol(company_name: string): number | null {
    const parts = company_name.split(' ');
    const strikePart = parts.find(p => !isNaN(Number(p)) && p.length > 4);
    return strikePart ? parseInt(strikePart, 10) : null;
  }
  
  private sortSensexResults(results: Symbol[]): Symbol[] {
    return results.sort((a, b) => {
      const dateA = this.getExpiryDateFromSymbol(a.company_name);
      const dateB = this.getExpiryDateFromSymbol(b.company_name);

      if (dateA && dateB) {
        if (dateA.getTime() !== dateB.getTime()) {
          return dateA.getTime() - dateB.getTime();
        }
      }

      const strikeA = this.getStrikeFromSymbol(a.company_name);
      const strikeB = this.getStrikeFromSymbol(b.company_name);

      if (strikeA !== null && strikeB !== null) {
        return strikeA - strikeB;
      }
      
      return 0;
    });
  }
}
