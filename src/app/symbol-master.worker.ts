/// <reference lib="webworker" />

import { Symbol } from './model/symbol'; // Assuming your model is accessible

addEventListener('message', ({ data }) => {
  const { url, storeName } = data;
  console.log(`[Worker] Received message for store: ${storeName}`);
  console.log(`[Worker] Fetching data from: ${url}`);

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then(responseObject => {
      // 1. Handle Fyers' specific "no data" message
      if (responseObject && responseObject.message === 'No data found') {
        console.warn(`[Worker] No data available for ${storeName}. Treating as empty.`);
        postMessage({ storeName, symbols: [] });
        return;
      }

      let rawSymbols: any[] = [];

      // 2. The data can be in two formats:
      //    a) An object with a property that is an array (e.g., {"v": [...]})
      //    b) An object where each key is a symbol (e.g., {"NSE:SBIN-EQ": {...}})

      const potentialArray = Object.values(responseObject).find(value => Array.isArray(value));

      if (potentialArray) {
        // Format (a)
        rawSymbols = potentialArray;
      } else if (typeof responseObject === 'object' && responseObject !== null) {
        // Format (b)
        rawSymbols = Object.values(responseObject);
      } else {
        throw new Error(`Unrecognized data structure for ${storeName}`);
      }

      if (rawSymbols.length === 0) {
        console.warn(`[Worker] Response for ${storeName} contained no symbols.`);
        postMessage({ storeName, symbols: [] });
        return;
      }

      // 3. Map the raw API data to our internal Symbol interface
      const mappedSymbols: Symbol[] = rawSymbols.map((s: any) => ({
        symbol_id: s.exToken, // Using exToken as a unique ID
        symbol: s.exSymbol,
        exchange: s.exchangeName,
        segment: String(s.segment),
        lot_size: s.minLotSize,
        tick_size: s.tickSize,
        company_name: s.symDetails || s.exSymName || 'N/A',
        isin: s.isin,
        last_updated: new Date(s.lastUpdate).getTime() || 0
      }));

      console.log(`[Worker] Successfully processed ${mappedSymbols.length} symbols for ${storeName}.`);
      postMessage({ storeName, symbols: mappedSymbols });

    })
    .catch(error => {
      console.error(`[Worker] FATAL: Error processing data for ${url}:`, error);
      postMessage({ storeName, error: error.message });
    });
});
