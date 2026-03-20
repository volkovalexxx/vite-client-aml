// Generate random garbage GET parameters for URL obfuscation/tracking

const PARAM_NAMES = [
  'web3-wallet-checker', 'network', 'id', 'ads_id', 'tracking_id', 'ref_id',
  'campaign_id', 'source_id', 'g_ads', 'fb_pixel', 'utm_source', 'utm_medium',
  'utm_campaign', 'utm_content', 'click_id', 'visitor_id', 'session_id',
  'pixel_id', 'adgroup_id', 'creative_id', 'placement_id', 'device_id',
  'browser_id', 'user_hash', 'token', 'key', 'sig', 'v', 't', 'ts',
  'cid', 'gid', 'aid', 'pid', 'tid', 'rid', 'sid', 'uid'
];

const RANDOM_STRING_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

function generateRandomString(length = 16) {
  let result = '';
  for (let i = 0; i < length; i++) {
    result += RANDOM_STRING_CHARS.charAt(Math.floor(Math.random() * RANDOM_STRING_CHARS.length));
  }
  return result;
}

function generateRandomParamName() {
  // Sometimes use random name, sometimes from list
  if (Math.random() > 0.3) {
    return PARAM_NAMES[Math.floor(Math.random() * PARAM_NAMES.length)];
  }
  // Generate random param name
  return generateRandomString(Math.floor(Math.random() * 8) + 4);
}

export function generateGarbageParams(count = 8) {
  const params = new URLSearchParams();
  
  // Always add some standard looking params
  params.set('web3-wallet-checker', generateRandomString(24));
  params.set('network', Math.random() > 0.5 ? 'trx' : 'tron');
  params.set('id', generateRandomString(16));
  
  // Add random params
  const usedNames = new Set(['web3-wallet-checker', 'network', 'id']);
  
  for (let i = 0; i < count - 3; i++) {
    let name = generateRandomParamName();
    while (usedNames.has(name)) {
      name = generateRandomParamName();
    }
    usedNames.add(name);
    params.set(name, generateRandomString(Math.floor(Math.random() * 20) + 8));
  }
  
  return params.toString();
}

export function appendGarbageParams(existingParams = '') {
  const garbage = generateGarbageParams(6);
  if (!existingParams) return garbage;
  return `${existingParams}&${garbage}`;
}

export function updateUrlWithParams(params, navigate, location) {
  const search = params.toString();
  if (search !== location.search.slice(1)) {
    navigate(`${location.pathname}?${search}`, { replace: true });
  }
}
