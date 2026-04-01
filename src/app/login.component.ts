      import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
      import { FyersService } from './fyers.service';
      
      @Component({
        selector: 'app-login',
        template: `<button (click)="loginWithFyers()">Login with Fyers</button>`,
        changeDetection: ChangeDetectionStrategy.OnPush,
      })
      export class LoginComponent {
        private fyersService = inject(FyersService);
        private redirectUri = `${window.location.origin}/auth-callback`;
      
        loginWithFyers(): void {
          const url = this.fyersService.getLoginUrl(this.redirectUri);
          window.location.href = url;
        }
      }