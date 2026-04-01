
import { ChangeDetectionStrategy, Component, signal, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { SymbolMasterService } from '../symbol-master.service';
import { Symbol } from '../model/symbol';
import { debounceTime, distinctUntilChanged, switchMap, catchError, tap } from 'rxjs/operators';
import { EMPTY } from 'rxjs';

@Component({
  selector: 'app-symbol-search',
  templateUrl: './symbol-search.component.html',
  styleUrls: ['./symbol-search.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, ReactiveFormsModule]
})
export class SymbolSearchComponent implements OnInit {
  public symbolMasterService = inject(SymbolMasterService);
  public searchResults = signal<Symbol[]>([]);
  public isLoading = signal(false);
  public error = signal<string | null>(null);
  public searchControl = new FormControl('');

  ngOnInit(): void {
    this.searchControl.valueChanges.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      tap(() => {
        this.isLoading.set(true);
        this.error.set(null);
        this.searchResults.set([]);
      }),
      switchMap(name => {
        if (name) {
          return this.symbolMasterService.findSymbolsByName('BSE_FO_sym_master', name).catch(err => {
            console.error('Error searching for symbols:', err);
            this.error.set('Failed to search for symbols. Please try again later.');
            return EMPTY;
          });
        } else {
          return EMPTY;
        }
      }),
      tap(() => this.isLoading.set(false))
    ).subscribe(results => {
      this.searchResults.set(results as Symbol[]);
    });
  }

  forceResync(): void {
    this.symbolMasterService.forceSyncData();
  }
  
  // This method is now implicitly handled by the reactive stream
  // but we can keep it for any potential direct calls if needed.
  search(name: string): void {
    this.searchControl.setValue(name);
  }
}
