import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-layout',
  template: `
    <mat-sidenav-container class="sidenav-container">
      <mat-sidenav #sidenav mode="side" opened class="sidenav">
        <div class="logo-container">
          <img src="/assets/logo.svg" alt="Fyers App Logo" class="logo">
          <span class="logo-text">Fyers App</span>
        </div>
        <mat-nav-list>
          <a mat-list-item routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}">
            <mat-icon>dashboard</mat-icon> Dashboard
          </a>
          <a mat-list-item routerLink="/account/funds" routerLinkActive="active-link">
            <mat-icon>account_balance_wallet</mat-icon> Funds
          </a>
          <a mat-list-item routerLink="/account/holdings" routerLinkActive="active-link">
            <mat-icon>inventory</mat-icon> Holdings
          </a>
          <a mat-list-item routerLink="/account/positions" routerLinkActive="active-link">
            <mat-icon>work</mat-icon> Positions
          </a>
          <a mat-list-item routerLink="/support-resistance-setup" routerLinkActive="active-link">
            <mat-icon>show_chart</mat-icon> S&R Setup
          </a>
          <a mat-list-item routerLink="/sensex-search" routerLinkActive="active-link">
            <mat-icon>analytics</mat-icon> SENSEX Search
          </a>
          <a mat-list-item routerLink="/user-selected-strike" routerLinkActive="active-link">
            <mat-icon>checklist</mat-icon> Selected Strikes
          </a>
          <a mat-list-item routerLink="/profile" routerLinkActive="active-link">
            <mat-icon>account_circle</mat-icon> Profile
          </a>
          <a mat-list-item routerLink="/login" routerLinkActive="active-link">
            <mat-icon>login</mat-icon> Login
          </a>
        </mat-nav-list>
      </mat-sidenav>
      <mat-sidenav-content>
        <mat-toolbar color="primary">
          <span class="spacer"></span>
          <button mat-icon-button (click)="logout()">
            <mat-icon>logout</mat-icon>
          </button>
        </mat-toolbar>
        <main class="main-content">
          <router-outlet></router-outlet>
        </main>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .sidenav-container {
      height: 100%;
    }

    .sidenav {
      width: 250px;
      background-color: #f4f6f8;
    }

    .logo-container {
      display: flex;
      align-items: center;
      padding: 16px;
      border-bottom: 1px solid #e0e0e0;
    }

    .logo {
      height: 40px;
      width: auto;
      margin-right: 16px;
    }

    .logo-text {
      font-size: 20px;
      font-weight: bold;
      color: #333;
    }

    .mat-nav-list a {
      color: #555;
      font-size: 16px;
      margin: 8px 0;
      transition: background-color 0.3s, color 0.3s;
    }

    .mat-nav-list a.active-link {
      background-color: #e3f2fd;
      color: #0d47a1;
      font-weight: 500;
    }

    .mat-nav-list a mat-icon {
      margin-right: 20px;
    }

    .main-content {
      padding: 24px;
      background-color: #fff;
    }

    .spacer {
      flex: 1 1 auto;
    }

    mat-toolbar {
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatSidenavModule,
    MatListModule
  ]
})
export class LayoutComponent {
  private router = inject(Router);

  logout(): void {
    this.router.navigate(['/login']);
  }
}
