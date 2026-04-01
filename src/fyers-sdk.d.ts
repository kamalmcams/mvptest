declare module 'fyers-web-sdk-v3' {
    export class fyersModel {
      constructor();
      setAppId(appId: string): void;
      setAccessToken(accessToken: string): void;
      
      get_profile(): Promise<any>;
      get_funds(): Promise<any>;
      get_holdings(): Promise<any>;
      get_positions(): Promise<any>;
      get_orders(): Promise<any>; // For OrderBook
      get_tradebook(): Promise<any>;
      
      place_order(data: any): Promise<any>;
      modify_order(data: any): Promise<any>;
      cancel_order(data: any): Promise<any>;
      
      history(data: any): Promise<any>;
      quotes(data: string): Promise<any>;
    }
  }