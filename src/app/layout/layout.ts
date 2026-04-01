
import { ChangeDetectionStrategy, Component, computed, signal, inject, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { FyersService } from '../fyers.service';

@Component({
  selector: 'app-layout',
  imports: [
    CommonModule,
    RouterModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './layout.html',
  styleUrls: ['./layout.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LayoutComponent {
  @ViewChild('sidenav') sidenav!: MatSidenav;
  private breakpointObserver = inject(BreakpointObserver);
  private fyersService = inject(FyersService);
  private redirectUri = `${window.location.origin}/auth-callback`;

  isHandset = toSignal(this.breakpointObserver.observe(Breakpoints.Handset));
  isAuthenticated = this.fyersService.isAuthenticated;

  closeSidenav() {
    if (this.isHandset()) {
      this.sidenav.close();
    }
  }

  login(): void {
    const url = this.fyersService.getLoginUrl(this.redirectUri);
    window.location.href = url;
  }

  logout(): void {
    this.fyersService.logout();
  }
}
