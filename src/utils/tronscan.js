const TRONSCAN_API_KEY = '4fbe1354-a2e3-491c-9805-0e002f4ea879';
const TRONSCAN_BASE_URL = 'https://apilist.tronscanapi.com/api';

export async function fetchWalletStats(address) {
  if (!address || !address.startsWith('T')) return null;
  
  try {
    const response = await fetch(`${TRONSCAN_BASE_URL}/accountv2?address=${address}`, {
      headers: {
        'TRON-PRO-API-KEY': TRONSCAN_API_KEY,
      },
    });
    
    if (!response.ok) {
      throw new Error(`TronScan API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Extract balances
    let trxBalance = 0;
    let usdtBalance = 0;
    
    // TRX balance (in SUN, convert to TRX)
    if (data.balance !== undefined) {
      trxBalance = Number(data.balance) / 1e6;
    }
    
    // Find USDT in token balances
    if (data.withPriceTokens && Array.isArray(data.withPriceTokens)) {
      const usdtToken = data.withPriceTokens.find(
        token => token.tokenAbbr === 'USDT' || token.tokenName === 'Tether USD'
      );
      if (usdtToken && usdtToken.balance) {
        usdtBalance = Number(usdtToken.balance) / 1e6;
      }
    }
    
    // Transaction count
    const transactionCount = data.transactions || 0;
    const transactionsIn = data.transactions_in || 0;
    const transactionsOut = data.transactions_out || 0;
    
    // Account creation date
    const createTime = data.date_created 
      ? new Date(data.date_created).toLocaleString('en-GB', {
          day: '2-digit',
          month: '2-digit',
          year: 'numeric',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      : '—';
    
    return {
      trxBalance,
      usdtBalance,
      transactionCount,
      transactionsIn,
      transactionsOut,
      createTime,
      transfersStr: `${transactionCount} (${transactionsIn} In / ${transactionsOut} Out)`,
      rawData: data,
    };
  } catch (error) {
    console.error('[TronScan] Error fetching wallet stats:', error);
    return null;
  }
}
