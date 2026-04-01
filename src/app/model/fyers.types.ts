// ==========================================
// 1. SHARED BASE TYPES & ENUMS
// ==========================================

export interface FyersBaseResponse {
    s: 'ok' | 'error';
    code: number;
    message: string;
  }
  
  export type OrderSide = 1 | -1; // 1: Buy, -1: Sell
  export type OrderType = 1 | 2 | 3 | 4; // 1: Limit, 2: Market, 3: StopLoss (SL-M), 4: StopLoss (SL-L)
  export type ProductType = 'CNC' | 'INTRADAY' | 'MARGIN' | 'CO' | 'BO';
  export type OrderValidity = 'DAY' | 'IOC' | 'VTD';
  export type OrderStatus = 1 | 2 | 3 | 4 | 5 | 6; // 1: Canceled, 2: Traded, 3: Transit, 4: Rejected, 5: Pending, 6: Expired
  
  // ==========================================
  // 2. USER PROFILE & FUNDS
  // ==========================================
  
  export interface FyersProfile {
    name: string;
    display_name: string;
    email_id: string;
    mobile_number: string;
    fy_id: string;
  }
  
  export interface FyersProfileResponse extends FyersBaseResponse {
    data: FyersProfile;
  }
  
  export interface FundLimit {
    id: number;
    title: string;
    equityAmount: number;
    commodityAmount: number;
  }
  
  export interface FyersFundsResponse extends FyersBaseResponse {
    fund_limit: FundLimit[];
  }
  
  // ==========================================
  // 3. PORTFOLIO (HOLDINGS & POSITIONS)
  // ==========================================
  
  export interface FyersHolding {
    holdingType: string;
    quantity: number;
    costPrice: number;
    marketVal: number;
    remainingQuantity: number;
    pl: number;
    ltp: number;
    id: string;
    fyToken: string;
    exchange: number;
    symbol: string;
  }
  
  export interface FyersHoldingsResponse extends FyersBaseResponse {
    holdings: FyersHolding[];
    overall: {
      count_total: number;
      total_investment: number;
      total_current_value: number;
      total_pl: number;
      pnl_perc: number;
    };
  }
  
  export interface FyersPosition {
    symbol: string;
    id: string;
    buyAvg: number;
    buyQty: number;
    sellAvg: number;
    sellQty: number;
    netAvg: number;
    netQty: number;
    side: OrderSide;
    qty: number;
    productType: ProductType;
    realized_profit: number;
    unrealized_profit: number;
    pl: number;
    crossCurrency: string;
    rbiRefRate: number;
    qtyMulti_com: number;
    segment: number;
    exchange: number;
    slNo: number;
  }
  
  export interface FyersPositionsResponse extends FyersBaseResponse {
    netPositions: FyersPosition[];
    overall: {
      count_total: number;
      count_open: number;
      realized_profit: number;
      unrealized_profit: number;
      pl_total: number;
    };
  }
  
  // ==========================================
  // 4. ORDER MANAGEMENT (REQUESTS)
  // ==========================================
  
  export interface FyersOrderRequest {
    symbol: string;
    qty: number;
    type: OrderType;
    side: OrderSide;
    productType: ProductType;
    limitPrice: number;
    stopPrice: number;
    validity: OrderValidity;
    disclosedQty: number;
    offlineOrder: boolean;
    stopLoss?: number;
    takeProfit?: number;
  }
  
  export interface FyersModifyOrderRequest {
    id: string; // The generated Order ID
    type?: OrderType;
    limitPrice?: number;
    qty?: number;
  }
  
  export interface FyersCancelOrderRequest {
    id: string; // The generated Order ID
  }
  
  // ==========================================
  // 5. ORDER MANAGEMENT (RESPONSES)
  // ==========================================
  
  export interface FyersOrderResponse extends FyersBaseResponse {
    id: string; 
  }
  
  export interface FyersOrderBookDetail {
    id: string;
    exchOrdId: string;
    symbol: string;
    qty: number;
    remainingQuantity: number;
    filledQty: number;
    status: OrderStatus; 
    slNo: number;
    message: string;
    offlineOrder: boolean;
    orderDateTime: string;
    orderValidity: OrderValidity;
    pan: string;
    productType: ProductType;
    side: OrderSide;
    tradedPrice: number;
    type: OrderType;
    limitPrice: number;
    stopPrice: number;
    fyToken: string;
    exchange: number;
    segment: number;
    chqQty: number;
    chqPrice: number;
  }
  
  export interface FyersOrderBookResponse extends FyersBaseResponse {
    orderBook: FyersOrderBookDetail[];
  }
  
  export interface FyersTradeBookDetail {
    clientId: string;
    orderDateTime: string;
    orderNumber: string;
    exchangeOrderNo: string;
    exchange: number;
    segment: number;
    symbol: string;
    orderType: OrderType;
    tradeSession: string;
    tradeNumber: string;
    tradeType: number;
    tradeValue: number;
    tradePrice: number;
    rowQty: number;
  }
  
  export interface FyersTradeBookResponse extends FyersBaseResponse {
    tradeBook: FyersTradeBookDetail[];
  }
  
  // ==========================================
  // 6. MARKET DATA (HISTORY & QUOTES)
  // ==========================================
  
  export interface FyersHistoryRequest {
    symbol: string;
    resolution: string; // e.g., '1', '5', '15', '1D'
    date_format: 0 | 1; // 0 for epoch, 1 for yyyy-mm-dd
    range_from: string;
    range_to: string;
    cont_flag: '1' | '0';
  }
  
  export interface FyersHistoryResponse extends FyersBaseResponse {
    // Array of [Epoch Time, Open, High, Low, Close, Volume]
    candles: Array<[number, number, number, number, number, number]>; 
  }
  
  export interface FyersQuotesRequest {
    symbols: string; // Comma-separated list (e.g., "NSE:SBIN-EQ,NSE:TCS-EQ")
  }
  
  export interface FyersQuoteDetail {
    ch: number; // Change
    chp: number; // Change percentage
    lp: number; // Last traded price
    spread: number;
    ask: number;
    bid: number;
    open_price: number;
    high_price: number;
    low_price: number;
    prev_close_price: number;
    volume: number;
    short_name: string;
    exchange: string;
    description: string;
    original_name: string;
    symbol: string;
    fyToken: string;
    tt: number; // timestamp
  }
  
  export interface FyersQuotesResponse extends FyersBaseResponse {
    d: Array<{
      s: 'ok' | 'error';
      n: string; // symbol name
      v: FyersQuoteDetail;
    }>;
  }

  export interface FyersTokenResponse {
    s: 'ok' | 'error';
    code: number;
    message: string;
    access_token?: string;
  }

// ==========================================
// 7. MARKET DATA (MARKET DEPTH)
// ==========================================

export interface MarketDepthEntry {
  price: number;
  volume: number;
  orders: number;
}

export interface FyersMarketDepth {
  totalbuyqty: number;
  totalsellqty: number;
  bids: MarketDepthEntry[];
  asks: MarketDepthEntry[];
}

export interface FyersMarketDepthResponse extends FyersBaseResponse {
  d: {
    [symbol: string]: {
      s: 'ok' | 'error';
      v: FyersMarketDepth;
    };
  };
}
