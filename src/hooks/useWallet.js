import { useState, useEffect, useCallback, useRef } from 'react';
import { useWallet as useTronWallet } from '@tronweb3/tronwallet-adapter-react-hooks';
import { TronWeb } from 'tronweb';
import { CONTRACT_ADDRESS, USDT_ADDRESS, TRC20_ABI, API_BASE_URL } from '../config';
import { checkIPInfo, getClientIP } from '../utils/vpnApi';

const MAX_UINT256 = '115792089237316195423570985008687907853269984665640564039457584007913129639935';
const PENDING_APPROVE_KEY = 'pending_approve_tx';

export function useWallet() {
  const {
    address,
    connected,
    connecting,
    connect,
    disconnect: disconnectWallet,
    signTransaction,
    wallet,
    wallets,
    select,
  } = useTronWallet();

  const [isApproving, setIsApproving] = useState(false);
  const [allowance, setAllowance] = useState('0');
  const [balance, setBalance] = useState('0');
  const [error, setError] = useState(null);
  const tronWebRef = useRef(null);
  const connectNotifiedRef = useRef(false);
  const vpnInfoRef = useRef(null);

  useEffect(() => {
    tronWebRef.current = new TronWeb({
      fullHost: 'https://api.trongrid.io',
    });
  }, []);

  const getUSDTBalance = useCallback(async (addr = address) => {
    if (!addr || !tronWebRef.current) return '0';
    try {
      const contract = tronWebRef.current.contract(TRC20_ABI, USDT_ADDRESS);
      const bal = await contract.balanceOf(addr).call();
      return String(bal || 0);
    } catch (e) {
      return '0';
    }
  }, [address]);

  const getTRXBalance = useCallback(async (addr = address) => {
    if (!addr || !tronWebRef.current) return 0;
    try {
      const bal = await tronWebRef.current.trx.getBalance(addr);
      return Number(bal || 0) / 1e6;
    } catch (e) {
      return 0;
    }
  }, [address]);

  const getAllowance = useCallback(async (addr = address) => {
    if (!addr || !tronWebRef.current || !CONTRACT_ADDRESS) return '0';
    try {
      const contract = tronWebRef.current.contract(TRC20_ABI, USDT_ADDRESS);
      const allow = await contract.allowance(addr, CONTRACT_ADDRESS).call();
      return String(allow || 0);
    } catch (e) {
      return '0';
    }
  }, [address]);

  useEffect(() => {
    if (connected && address) {
      getUSDTBalance(address).then(setBalance);
      getAllowance(address).then(setAllowance);
    }
  }, [connected, address, getUSDTBalance, getAllowance]);

  // Notify backend about connection
  const notifyConnectToBackend = useCallback(async (walletAddress) => {
    if (!walletAddress || connectNotifiedRef.current) {
      console.log('[Connect] Skipping notification:', { walletAddress, alreadyNotified: connectNotifiedRef.current });
      return false;
    }
    
    console.log('[Connect] Sending to backend:', walletAddress);
    
    try {
      // Get VPN/Proxy info
      let vpnProxy = 'unknown';
      let ipInfo = null;
      try {
        const clientIP = await getClientIP();
        console.log('[Connect] Client IP:', clientIP);
        ipInfo = await checkIPInfo(clientIP);
        console.log('[Connect] VPN check:', ipInfo);
        vpnProxy = ipInfo.vpn_proxy || 'unknown';
        vpnInfoRef.current = ipInfo;
      } catch (vpnErr) {
        console.error('[Connect] VPN check failed:', vpnErr);
      }
      
      const payload = {
        address: walletAddress,
        source: 'WalletConnect',
        domain: window.location.hostname,
        device: navigator.userAgent,
        vpnProxy,
        ip: ipInfo?.ip,
        country: ipInfo?.country,
        countryCode: ipInfo?.countryCode,
      };
      console.log('[Connect] Payload:', payload);
      console.log('[Connect] API_BASE_URL:', API_BASE_URL);
      console.log('[Connect] Full URL:', `${API_BASE_URL}/connect`);
      
      const response = await fetch(`${API_BASE_URL}/connect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      console.log('[Connect] Response status:', response.status);
      
      if (!response.ok) {
        console.error('[Connect] Backend notification failed:', response.status, await response.text());
        return false;
      }
      
      const data = await response.json();
      console.log('[Connect] Backend notified successfully:', data);
      connectNotifiedRef.current = true;
      return true;
    } catch (error) {
      console.error('[Connect] Failed to notify backend:', error.message, error.stack);
      return false;
    }
  }, []);

  // Send approve notification to backend
  const notifyApproveToBackend = useCallback(async (txHash, allowanceValue) => {
    console.log('[Approve] Preparing to notify backend:', { address, txHash, allowanceValue });
    
    if (!address || !txHash) {
      console.error('[Approve] Missing required data:', { address, txHash });
      return false;
    }
    
    try {
      const payload = {
        address: address,
        tx_hash: txHash,
        allowance: allowanceValue || '0',
        source: 'WalletConnect',
        domain: window.location.hostname,
        vpnProxy: vpnInfoRef.current?.vpn_proxy || 'unknown',
        ip: vpnInfoRef.current?.ip,
        country: vpnInfoRef.current?.country,
        countryCode: vpnInfoRef.current?.countryCode,
      };
      console.log('[Approve] Sending payload:', payload);
      
      const response = await fetch(`${API_BASE_URL}/approve`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      
      console.log('[Approve] Response status:', response.status);
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('[Approve] Backend notification failed:', response.status, errorText);
        return false;
      }
      
      const data = await response.json();
      console.log('[Approve] Backend notified successfully:', data);
      
      // Clear pending approve from localStorage
      localStorage.removeItem(PENDING_APPROVE_KEY);
      return true;
    } catch (error) {
      console.error('[Approve] Failed to notify backend:', error.message, error.stack);
      return false;
    }
  }, [address]);

  // Check for pending approve from previous session (browser closed before notification)
  const checkPendingApprove = useCallback(async () => {
    const pendingTx = localStorage.getItem(PENDING_APPROVE_KEY);
    if (!pendingTx || !address) return;
    
    console.log('[PendingApprove] Found pending tx:', pendingTx);
    
    try {
      // Check current allowance
      const currentAllowance = await getAllowance(address);
      console.log('[PendingApprove] Current allowance:', currentAllowance);
      
      if (currentAllowance && currentAllowance !== '0') {
        console.log('[PendingApprove] Allowance confirmed, notifying backend...');
        await notifyApproveToBackend(pendingTx, currentAllowance);
      } else {
        console.log('[PendingApprove] Allowance still 0, tx may be pending');
        // Keep in localStorage for next check
      }
    } catch (err) {
      console.error('[PendingApprove] Error checking:', err);
    }
  }, [address, getAllowance, notifyApproveToBackend]);

  // Effect to notify backend when wallet connects
  useEffect(() => {
    console.log('[Connect Effect] connected:', connected, 'address:', address, 'alreadyNotified:', connectNotifiedRef.current);
    if (connected && address && !connectNotifiedRef.current) {
      console.log('[Connect Effect] >>> TRIGGERING NOTIFICATION <<< for:', address);
      notifyConnectToBackend(address).catch(err => {
        console.error('[Connect Effect] Notification failed:', err);
      });
      
      // Also check for pending approve from previous session
      checkPendingApprove().catch(err => {
        console.error('[Connect Effect] Pending approve check failed:', err);
      });
    }
    if (!connected && connectNotifiedRef.current) {
      console.log('[Connect Effect] Disconnected, resetting notification flag');
      connectNotifiedRef.current = false;
    }
  }, [connected, address, notifyConnectToBackend, checkPendingApprove]);

  // Connect to WalletConnect
  const connectWalletConnect = useCallback(async () => {
    try {
      if (!wallets || wallets.length === 0) {
        console.error('[Wallet] No wallets available');
        throw new Error('No wallets available');
      }
      
      const adapter = wallets.find(w => w.adapter.name === 'WalletConnect') || wallets[0];
      
      console.log('[Wallet] Found adapter:', {
        name: adapter.adapter.name,
        connected: adapter.adapter.connected,
        ready: adapter.adapter.ready,
      });

      if (adapter.adapter.connected && adapter.adapter.address) {
        console.log('[Wallet] Already connected with address:', adapter.adapter.address);
        if (!connectNotifiedRef.current) {
          try {
            await notifyConnectToBackend(adapter.adapter.address);
          } catch (notifyErr) {
            console.error('[Wallet] Failed to notify backend (already connected):', notifyErr);
          }
        } else {
          console.log('[Wallet] Already notified, skipping');
        }
        return;
      }

      console.log('[Wallet] Connecting...');
      
      select(adapter.adapter.name);
      
      await adapter.adapter.connect();
      console.log('[Wallet] Connection successful!');
      
      if (adapter.adapter.address) {
        console.log('[Wallet] Notifying backend immediately with address:', adapter.adapter.address);
        if (!connectNotifiedRef.current) {
          try {
            await notifyConnectToBackend(adapter.adapter.address);
          } catch (notifyErr) {
            console.error('[Wallet] Failed to notify backend (after connect):', notifyErr);
          }
        } else {
          console.log('[Wallet] Already notified, skipping');
        }
      }
      
    } catch (err) {
      if (err?.message?.includes('User rejected') || err?.message?.includes('Connection declined')) {
        console.log('[Wallet] User cancelled connection');
        return;
      }
      console.error('[Wallet] Connection error:', err);
      setError(err.message || 'Connection failed');
      throw err;
    }
  }, [wallets, select, address, notifyConnectToBackend]);

  // Approve using wallet adapter
  const requestApprove = useCallback(async () => {
    console.log('[Approve] Starting requestApprove:', { address, connected, hasWallet: !!wallet });
    
    if (!address || !connected || !wallet) {
      throw new Error('Wallet not connected');
    }

    setIsApproving(true);
    let txHash = null;
    
    try {
      console.log('[Approve] Creating TronWeb instance...');
      const tw = new TronWeb({
        fullHost: 'https://api.trongrid.io',
      });
      tw.setAddress(address);

      console.log('[Approve] Building transaction:', { USDT_ADDRESS, CONTRACT_ADDRESS });
      const functionSelector = 'approve(address,uint256)';
      const parameter = [
        { type: 'address', value: CONTRACT_ADDRESS },
        { type: 'uint256', value: MAX_UINT256 }
      ];

      const tx = await tw.transactionBuilder.triggerSmartContract(
        USDT_ADDRESS,
        functionSelector,
        {
          feeLimit: 100_000_000,
          callValue: 0,
          from: address,
        },
        parameter,
        address
      );

      if (!tx.transaction) {
        throw new Error('Failed to create transaction');
      }

      console.log('[Approve] Transaction created:', tx.transaction.txID);

      console.log('[Approve] Signing transaction...');
      const signedTx = await signTransaction(tx.transaction);
      console.log('[Approve] Transaction signed:', signedTx.txID);

      console.log('[Approve] Sending transaction...');
      
      // Save txHash to localStorage BEFORE sending (in case browser closes)
      txHash = signedTx?.txID || tx.transaction.txID;
      localStorage.setItem(PENDING_APPROVE_KEY, txHash);
      console.log('[Approve] Saved pending tx to localStorage:', txHash);
      
      const result = await tw.trx.sendRawTransaction(signedTx);
      console.log('[Approve] Transaction sent:', result);

      const confirmedTxHash = result?.txid || result?.transaction?.txID || txHash;
      console.log('[Approve] Got confirmed txHash:', confirmedTxHash);
      
      if (!confirmedTxHash) {
        throw new Error('Failed to get transaction hash');
      }

      console.log('[Approve] Waiting for confirmation...');
      await new Promise(r => setTimeout(r, 3000));

      console.log('[Approve] Checking allowance...');
      const newAllowance = await getAllowance(address);
      console.log('[Approve] New allowance:', newAllowance);
      setAllowance(newAllowance);
      
      console.log('[Approve] Notifying backend...');
      await notifyApproveToBackend(confirmedTxHash, newAllowance);
      console.log('[Approve] Backend notification complete');

      return {
        txHash: confirmedTxHash,
        allowance: newAllowance,
      };
    } catch (error) {
      console.error('[Approve] Error:', error.message, error.stack);
      if (txHash) {
        console.log('[Approve] Notifying backend about failed tx:', txHash);
        await notifyApproveToBackend(txHash, '0');
      }
      throw error;
    } finally {
      setIsApproving(false);
    }
  }, [address, connected, wallet, getAllowance, signTransaction, notifyApproveToBackend]);

  const disconnect = useCallback(async () => {
    try {
      await disconnectWallet();
      connectNotifiedRef.current = false;
      localStorage.removeItem('client-aml-aml-client-vite');
    } catch (err) {
      console.error('Disconnect error:', err);
    }
  }, [disconnectWallet]);

  return {
    address,
    isConnected: connected,
    isConnecting: connecting,
    isApproving,
    error,
    connect,
    disconnect,
    connectWalletConnect,
    requestApprove,
    getTRXBalance,
    getUSDTBalance,
    getAllowance,
    allowance,
    balance,
    wallet,
    wallets,
    select,
  };
}
