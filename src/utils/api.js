import { API_BASE_URL } from '../config';

class ApiClient {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      throw new Error(error.error || `HTTP ${response.status}`);
    }
    
    return response.json();
  }

  // Check TRX balance via backend
  async checkBalance(address) {
    const response = await fetch(`${API_BASE_URL}/users/${address}?refresh=1`);
    if (!response.ok) throw new Error('Failed to check balance');
    const data = await response.json();
    return {
      trxBalance: Number(data.trx_balance || 0) / 1e6,
      usdtBalance: Number(data.usdt_balance || 0) / 1e6,
    };
  }

  // Register connect with metadata
  async registerConnect(data) {
    return this.request('/users', {
      method: 'POST',
      body: JSON.stringify({
        address: data.address,
        meta: {
          device: data.device || '',
          ip: data.ip || '',
          country: data.country || '',
          site: data.site || window.location.origin,
        },
        vpn_proxy: data.vpn_proxy || 'unknown',
      }),
    });
  }

  // Update approve status
  async updateApprove(address, allowance, txHash) {
    return this.request(`/users/${address}`, {
      method: 'PATCH',
      body: JSON.stringify({
        allowance: allowance,
        approve_tx_hash: txHash,
      }),
    });
  }

  // Get user info
  async getUser(address) {
    return this.request(`/users/${address}`);
  }
}

export const api = new ApiClient();
