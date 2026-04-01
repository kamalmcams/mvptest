import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-watchlist',
  imports: [CommonModule, MatButtonModule, MatIconModule],
  templateUrl: './watchlist.html',
  styleUrl: './watchlist.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WatchlistComponent {}
