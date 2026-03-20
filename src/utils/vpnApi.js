import { VPNAPI_KEY } from '../config';

const VPNAPI_BASE = 'https://vpnapi.io/api';

export async function checkIPInfo(ip = '') {
  try {
    const targetIp = ip || '';
    const url = `${VPNAPI_BASE}/${targetIp}?key=${VPNAPI_KEY}`;
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`VPNAPI error: ${response.status}`);
    }
    
    const data = await response.json();
    
    return {
      ip: data.ip || targetIp || 'unknown',
      country: data.location?.country || '',
      countryCode: data.location?.country_code || '',
      city: data.location?.city || '',
      vpn: data.security?.vpn || false,
      proxy: data.security?.proxy || false,
      tor: data.security?.tor || false,
      vpn_proxy: data.security?.vpn || data.security?.proxy ? 'yes' : 'no',
    };
  } catch (error) {
    console.error('[VPNAPI] Error:', error);
    return {
      ip: ip || 'unknown',
      country: '',
      countryCode: '',
      city: '',
      vpn: false,
      proxy: false,
      tor: false,
      vpn_proxy: 'unknown',
    };
  }
}

export async function getClientIP() {
  try {
    const response = await fetch('https://api.ipify.org?format=json');
    const data = await response.json();
    return data.ip;
  } catch (error) {
    console.error('[IP] Error getting client IP:', error);
    return '';
  }
}
