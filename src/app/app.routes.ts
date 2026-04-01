import { Routes } from '@angular/router';
import { AccountComponent } from './account/account';
import { AuthCallbackComponent } from './app-auth-callback';
import { DashboardComponent } from './dashboard/dashboard';
import { FundsComponent } from './funds/funds';
import { HoldingsComponent } from './holdings/holdings';
import { LoginComponent } from './login.component';
import { PositionsComponent } from './positions/positions';
import { LayoutComponent } from './layout.component';
import { SupportandresistancesetupComponent } from './supportandresistancesetup/supportandresistancesetup';
import { ProfileComponent } from './profile/profile';
import { SensexSearchComponent } from './sensex-search/sensex-search.component';
import { SymbolSearchComponent } from './symbol-search/symbol-search.component';
import { StrikeLevelAssigner } from './strike-level-assigner/strike-level-assigner';

export const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    children: [
      { path: '', component: DashboardComponent },
      { path: 'dashboard', redirectTo: '', pathMatch: 'full' },
      {
        path: 'account',
        component: AccountComponent,
        children: [
          { path: '', redirectTo: 'funds', pathMatch: 'full' },
          { path: 'funds', component: FundsComponent },
          { path: 'holdings', component: HoldingsComponent },
          { path: 'positions', component: PositionsComponent },
        ]
      },
      { path: 'support-resistance-setup', component: SupportandresistancesetupComponent },
      { path: 'profile', component: ProfileComponent },
      { path: 'sensex-search', component: SensexSearchComponent },
      { path: 'symbol-search', component: SymbolSearchComponent },
      { path: 'assign-levels', component: StrikeLevelAssigner },
    ]
  },
  { path: 'login', component: LoginComponent },
  { path: 'auth-callback', component: AuthCallbackComponent },
];
