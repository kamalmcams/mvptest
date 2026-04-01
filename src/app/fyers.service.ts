import { Injectable, inject, signal } from '@angular/core';
import { fyersModel } from 'fyers-web-sdk-v3';
import { from, Observable, switchMap, tap } from 'rxjs';
import { FyersProfileResponse, FyersFundsResponse, FyersHoldingsResponse, FyersPositionsResponse, FyersOrderRequest, FyersOrderResponse, FyersModifyOrderRequest, FyersCancelOrderRequest, FyersOrderBookResponse, FyersTradeBookResponse, FyersHistoryRequest, FyersHistoryResponse, FyersQuotesResponse, FyersMarketDepthResponse, FyersTokenResponse } from './model/fyers.types';
import { HttpClient } from '@angular/common/http';
import { FYERS_APP_ID, FYERS_SECRET_ID } from './auth.config'; // Import constants

@Injectable({
  providedIn: 'root'
})
export class FyersService {
  private fyersSdk: fyersModel;
  private http = inject(HttpClient);
  private readonly AUTH_URL = 'https://api-t1.fyers.in/api/v3/generate-authcode';
  private readonly TOKEN_URL = 'https://api-t1.fyers.in/api/v3/validate-authcode';

  public isAuthenticated = signal(false);

  constructor() {
    this.fyersSdk = new fyersModel();
    const token = localStorage.getItem('fyers_token');
    if (token) {
        this.initializeCredentials(token);
        this.isAuthenticated.set(true);
    }
  }

  public getLoginUrl(redirectUri: string, state: string = 'angular'): string {
    return `${this.AUTH_URL}?client_id=${FYERS_APP_ID}&redirect_uri=${redirectUri}&response_type=code&state=${state}`;
  }

  public generateAndSetToken(authCode: string): Observable<FyersTokenResponse> {
    const hashString = `${FYERS_APP_ID}:${FYERS_SECRET_ID}`;

    return from(this.generateSHA256(hashString)).pipe(
      switchMap((appIdHash) => {
        const payload = {
          grant_type: 'authorization_code',
          appIdHash: appIdHash,
          code: authCode
        };
        return this.http.post<FyersTokenResponse>(this.TOKEN_URL, payload);
      }),
      tap(response => {
        if (response.s === 'ok' && response.access_token) {
          this.initializeCredentials(response.access_token);
          localStorage.setItem('fyers_token', response.access_token);
          this.isAuthenticated.set(true);
        }
      })
    );
  }

  public initializeCredentials(accessToken: string): void {
    this.fyersSdk.setAppId(FYERS_APP_ID);
    this.fyersSdk.setAccessToken(accessToken);
  }

  public logout(): void {
    localStorage.removeItem('fyers_token');
    this.isAuthenticated.set(false);
    window.location.reload();
  }

  private async generateSHA256(message: string): Promise<string> {
    const msgBuffer = new TextEncoder().encode(message);
    const hashBuffer = await crypto.subtle.digest('SHA-256', msgBuffer);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  public getProfile(): Observable<FyersProfileResponse> {
    return from(this.fyersSdk.get_profile() as Promise<FyersProfileResponse>);
  }

  public getFunds(): Observable<FyersFundsResponse> {
    return from(this.fyersSdk.get_funds() as Promise<FyersFundsResponse>);
  }

  public getHoldings(): Observable<FyersHoldingsResponse> {
    return from(this.fyersSdk.get_holdings() as Promise<FyersHoldingsResponse>);
  }

  public getPositions(): Observable<FyersPositionsResponse> {
    return from(this.fyersSdk.get_positions() as Promise<FyersPositionsResponse>);
  }

  // ... (rest of the service remains the same)
}