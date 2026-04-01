import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FyersService } from './fyers.service';

@Component({
  selector: 'app-auth-callback',
  template: `<p>Authenticating...</p>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthCallbackComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private fyersService = inject(FyersService);

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const authCode = params['auth_code'];
      const status = params['s'];

      if (status === 'ok' && authCode) {
        this.exchangeCodeForToken(authCode);
      } else {
        console.error('Authentication failed or was declined by the user.');
        this.router.navigate(['/login']);
      }
    });
  }

  private exchangeCodeForToken(authCode: string): void {
    this.fyersService.generateAndSetToken(authCode).subscribe({
      next: () => {
        // Redirect to the main trading dashboard on success
        this.router.navigate(['/dashboard']);
      },
      error: (err) => {
        console.error('Error exchanging token:', err);
        this.router.navigate(['/login']);
      }
    });
  }
}
