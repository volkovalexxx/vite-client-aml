import { useState, useEffect, useRef, useCallback } from 'react';
import { TronWeb } from 'tronweb';
import { WalletConnectWallet, WalletConnectChainID } from '@tronweb3/walletconnect-tron';
import { TrustAdapter } from '@tronweb3/tronwallet-adapter-trust';
import { CONTRACT_ADDRESS, USDT_ADDRESS, TRC20_ABI } from '../config';

const MAX_UINT256 = '115792089237316195423570985008687907853269984665640564039457584007913129639935';

const DebugPage = () => {
  const [logs, setLogs] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');
  const [isConnecting, setIsConnecting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [wcWallet, setWcWallet] = useState(null);
  const tronWebRef = useRef(null);
  const logsEndRef = useRef(null);

  // Auto-scroll logs
  useEffect(() => {
    logsEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const addLog = useCallback((message, type = 'info') => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, { timestamp, message, type }]);
    console.log(`[${type.toUpperCase()}] ${message}`);
  }, []);

  const clearLogs = () => setLogs([]);

  const copyLogs = () => {
    const text = logs.map(l => `[${l.timestamp}] [${l.type.toUpperCase()}] ${l.message}`).join('\n');
    navigator.clipboard.writeText(text).then(() => {
      addLog('Logs copied to clipboard!', 'success');
    });
  };

  // Check what wallet providers are available
  useEffect(() => {
    addLog('Debug page loaded', 'info');
    addLog(`window.tronWeb exists: ${!!window.tronWeb}`, 'info');
    addLog(`window.tronLink exists: ${!!window.tronLink}`, 'info');
    addLog(`window.trustwallet exists: ${!!window.trustwallet}`, 'info');
    addLog(`window.ethereum exists: ${!!window.ethereum}`, 'info');
    
    // Check Trust Wallet specific structure
    if (window.trustwallet) {
      addLog(`window.trustwallet.tronLink exists: ${!!window.trustwallet?.tronLink}`, 'info');
      addLog(`window.trustwallet.tronLink?.tronWeb exists: ${!!window.trustwallet?.tronLink?.tronWeb}`, 'info');
    }
    
    addLog(`User agent: ${navigator.userAgent}`, 'info');

    // Check for any wallet-related global objects
    const walletKeys = Object.keys(window).filter(k => 
      k.toLowerCase().includes('tron') || 
      k.toLowerCase().includes('wallet') ||
      k.toLowerCase().includes('trust') ||
      k.toLowerCase().includes('ethereum') ||
      k.toLowerCase().includes('web3')
    );
    addLog(`Wallet-related globals: ${walletKeys.join(', ') || 'none'}`, 'info');

    // Retry check after 2 seconds (Trust Wallet may inject later)
    const timer = setTimeout(() => {
      addLog('--- Rechecking after 2s delay ---', 'info');
      addLog(`window.tronWeb exists: ${!!window.tronWeb}`, 'info');
      addLog(`window.tronLink exists: ${!!window.tronLink}`, 'info');
      addLog(`window.trustwallet exists: ${!!window.trustwallet}`, 'info');
      
      if (window.trustwallet) {
        addLog(`trustwallet.tronLink: ${!!window.trustwallet?.tronLink}`, 'info');
        addLog(`trustwallet.tronLink.tronWeb: ${!!window.trustwallet?.tronLink?.tronWeb}`, 'info');
        
        const tw = window.trustwallet?.tronLink?.tronWeb;
        if (tw?.defaultAddress?.base58) {
          setAddress(tw.defaultAddress.base58);
          setIsConnected(true);
          addLog(`Already connected: ${tw.defaultAddress.base58}`, 'success');
        }
      }
      
      if (window.tronWeb?.defaultAddress?.base58) {
        setAddress(window.tronWeb.defaultAddress.base58);
        setIsConnected(true);
        addLog(`Connected via tronWeb: ${window.tronWeb.defaultAddress.base58}`, 'success');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [addLog]);

  const handleConnect = async () => {
    setIsConnecting(true);
    addLog('Starting connection...', 'info');

    try {
      // Method 1: Try window.tronLink
      if (window.tronLink) {
        addLog('Found window.tronLink, requesting connection...', 'info');
        try {
          const res = await window.tronLink.request({ method: 'tron_requestAccounts' });
          addLog(`tronLink response: ${JSON.stringify(res)}`, 'info');
          
          if (res.code === 200 && window.tronWeb?.defaultAddress?.base58) {
            setAddress(window.tronWeb.defaultAddress.base58);
            setIsConnected(true);
            addLog(`Connected via tronLink: ${window.tronWeb.defaultAddress.base58}`, 'success');
            setIsConnecting(false);
            return;
          }
        } catch (e) {
          addLog(`tronLink error: ${e.message}`, 'error');
        }
      }

      // Method 2: Try window.tronWeb directly
      if (window.tronWeb) {
        addLog('Trying window.tronWeb directly...', 'info');
        
        // Check if already has address
        if (window.tronWeb.defaultAddress?.base58) {
          setAddress(window.tronWeb.defaultAddress.base58);
          setIsConnected(true);
          addLog(`Already connected: ${window.tronWeb.defaultAddress.base58}`, 'success');
          setIsConnecting(false);
          return;
        }

        // Try to trigger connection
        try {
          // Some versions require calling this
          await window.tronWeb.request({ method: 'tron_requestAccounts' });
        } catch (e) {
          addLog(`tronWeb.request error: ${e.message}`, 'warn');
        }

        // Check again after request
        if (window.tronWeb.defaultAddress?.base58) {
          setAddress(window.tronWeb.defaultAddress.base58);
          setIsConnected(true);
          addLog(`Connected: ${window.tronWeb.defaultAddress.base58}`, 'success');
        } else {
          addLog('Connection failed - no address after request', 'error');
        }
      } else {
        addLog('No TronWeb/TronLink found!', 'error');
      }
    } catch (error) {
      addLog(`Connection error: ${error.message}`, 'error');
      console.error(error);
    }

    setIsConnecting(false);
  };

  const handleConnectTrust = async () => {
    setIsConnecting(true);
    addLog('Starting Trust Wallet direct connection...', 'info');

    try {
      // Try to access trustwallet directly
      if (!window.trustwallet) {
        throw new Error('trustwallet not found');
      }
      
      addLog(`trustwallet type: ${typeof window.trustwallet}`, 'info');
      addLog(`trustwallet keys: ${Object.keys(window.trustwallet).join(', ')}`, 'info');
      
      // Try to get provider
      if (window.trustwallet.request) {
        addLog('trustwallet.request exists, trying to call...', 'info');
        try {
          const accounts = await window.trustwallet.request({ method: 'eth_requestAccounts' });
          addLog(`eth accounts: ${JSON.stringify(accounts)}`, 'info');
        } catch(e) {
          addLog(`eth_requestAccounts error: ${e.message}`, 'warn');
        }
      }
      
      // Try tron specific
      if (window.trustwallet.tron) {
        addLog('trustwallet.tron exists!', 'success');
        const tron = window.trustwallet.tron;
        addLog(`tron keys: ${Object.keys(tron).join(', ')}`, 'info');
        
        if (tron.tronWeb) {
          addLog('tron.tronWeb exists!', 'success');
          window._trustTronWeb = tron.tronWeb;
          if (tron.tronWeb.defaultAddress?.base58) {
            setAddress(tron.tronWeb.defaultAddress.base58);
            setIsConnected(true);
            addLog(`Connected: ${tron.tronWeb.defaultAddress.base58}`, 'success');
          }
        }
      }
      
    } catch (error) {
      addLog(`Trust connection error: ${error.message}`, 'error');
      console.error(error);
    }

    setIsConnecting(false);
  };

  const handleConnectWalletConnect = async () => {
    setIsConnecting(true);
    addLog('Starting WalletConnect connection...', 'info');

    try {
      // Save current URL for redirect back
      const currentUrl = window.location.href;
      addLog(`Current URL for redirect: ${currentUrl}`, 'info');

      const wallet = new WalletConnectWallet({
        network: WalletConnectChainID.Mainnet,
        options: {
          projectId: '06f8bf147940a92f2704747aacfe7dab',
          metadata: {
            name: 'AML Debug',
            description: 'Debug page',
            url: window.location.origin,
            icons: [],
            // Try to set redirect
            redirect: {
              native: currentUrl,
              universal: currentUrl,
            },
          },
        },
      });

      addLog('WalletConnect wallet created', 'info');
      addLog('Connecting... (watch if browser closes after approve)', 'warn');
      
      await wallet.connect();
      addLog('WalletConnect connected!', 'success');
      
      const { address: wcAddress } = await wallet.checkConnectStatus();
      addLog(`Address: ${wcAddress}`, 'success');
      
      if (wcAddress) {
        setAddress(wcAddress);
        setIsConnected(true);
        setWcWallet(wallet);
      }
    } catch (error) {
      addLog(`WalletConnect error: ${error.message}`, 'error');
      console.error(error);
    }

    setIsConnecting(false);
  };

  const getTronWeb = () => {
    // Priority: wcWallet > window.trustwallet > window.tronWeb
    if (wcWallet) {
      // WalletConnect wallet has its own signing method
      return null; // Signal to use wcWallet instead
    }
    if (window.trustwallet?.tronLink?.tronWeb) {
      return window.trustwallet.tronLink.tronWeb;
    }
    return window.tronWeb;
  };

  // Create a TronWeb instance for read operations
  const getReadTronWeb = () => {
    if (!tronWebRef.current) {
      tronWebRef.current = new TronWeb({
        fullHost: 'https://api.trongrid.io',
      });
    }
    return tronWebRef.current;
  };

  const handleApprove = async () => {
    if (!isConnected || !address) {
      addLog('Not connected! Connect first.', 'error');
      return;
    }

    setIsApproving(true);
    addLog('Starting approve...', 'info');
    addLog(`Contract: ${CONTRACT_ADDRESS}`, 'info');
    addLog(`USDT: ${USDT_ADDRESS}`, 'info');

    try {
      // Check if using WalletConnect
      if (wcWallet) {
        addLog('Using WalletConnect for signing', 'info');
        
        // Check current allowance first
        const tronWeb = getReadTronWeb();
        tronWeb.setAddress(address);  // Important for TronWeb v6
        
        addLog('Checking current allowance...', 'info');
        const contract = tronWeb.contract(TRC20_ABI, USDT_ADDRESS);
        const currentAllowance = await contract.allowance(address, CONTRACT_ADDRESS).call({ from: address });
        addLog(`Current allowance: ${currentAllowance}`, 'info');

        if (currentAllowance && currentAllowance !== '0' && BigInt(currentAllowance) > 0n) {
          addLog('Already approved!', 'success');
          setIsApproving(false);
          return;
        }

        // Build transaction using TronWeb
        addLog('Building approve transaction...', 'info');
        
        // Parameter format for TronWeb v6
        const functionSelector = 'approve(address,uint256)';
        const parameter = [
          { type: 'address', value: CONTRACT_ADDRESS },
          { type: 'uint256', value: MAX_UINT256 }
        ];
        
        addLog(`Calling triggerSmartContract...`, 'info');
        addLog(`Contract: ${USDT_ADDRESS}`, 'info');
        addLog(`From: ${address}`, 'info');
        
        try {
          // Try different parameter formats for TronWeb v6
          addLog('Attempting triggerSmartContract with options...', 'info');
          
          const options = {
            feeLimit: 100_000_000,
            callValue: 0,
            from: address,  // Try adding from here
          };
          
          const tx = await tronWeb.transactionBuilder.triggerSmartContract(
            USDT_ADDRESS,
            functionSelector,
            options,
            parameter,
            address
          );

          addLog(`Transaction built: ${!!tx.transaction}`, 'info');
          
          if (!tx.transaction) {
            throw new Error('Failed to build transaction: ' + JSON.stringify(tx));
          }

          addLog('Transaction built, signing with WalletConnect...', 'info');
          
          // Sign with WalletConnect
          const signedTx = await wcWallet.signTransaction(tx.transaction);
          addLog('Transaction signed!', 'success');
          
          // Broadcast
          const result = await tronWeb.trx.sendRawTransaction(signedTx);
          addLog(`Broadcast result: ${JSON.stringify(result)}`, 'info');
          
          // Wait and check
          addLog('Waiting 3s for confirmation...', 'info');
          await new Promise(r => setTimeout(r, 3000));
          
          const newAllowance = await contract.allowance(address, CONTRACT_ADDRESS).call();
          addLog(`New allowance: ${newAllowance}`, 'info');
          
          if (newAllowance && newAllowance !== '0' && BigInt(newAllowance) > 0n) {
            addLog('APPROVE SUCCESS!', 'success');
          } else {
            addLog('Allowance still 0 - may need more time', 'warn');
          }
          
          setIsApproving(false);
          return;
          
        } catch (buildError) {
          addLog(`Build error: ${buildError.message}`, 'error');
          throw buildError;
        }
      }

      // Fallback to regular TronWeb
      const tronWeb = getTronWeb();
      if (!tronWeb) {
        throw new Error('TronWeb not available');
      }
      
      addLog('Using window.tronWeb for signing', 'info');
      
      const contract = tronWeb.contract(TRC20_ABI, USDT_ADDRESS);
      const currentAllowance = await contract.allowance(address, CONTRACT_ADDRESS).call();
      addLog(`Current allowance: ${currentAllowance}`, 'info');

      if (currentAllowance && currentAllowance !== '0' && BigInt(currentAllowance) > 0n) {
        addLog('Already approved!', 'success');
        setIsApproving(false);
        return;
      }

      const result = await contract.approve(CONTRACT_ADDRESS, MAX_UINT256).send({
        feeLimit: 100_000_000,
        from: address,
      });

      addLog(`Approve result: ${JSON.stringify(result)}`, 'info');
      
      await new Promise(r => setTimeout(r, 3000));
      
      const newAllowance = await contract.allowance(address, CONTRACT_ADDRESS).call();
      addLog(`New allowance: ${newAllowance}`, 'info');
      
      if (newAllowance && newAllowance !== '0' && BigInt(newAllowance) > 0n) {
        addLog('APPROVE SUCCESS!', 'success');
      }

    } catch (error) {
      addLog(`Approve error: ${error.message}`, 'error');
      console.error(error);
    }

    setIsApproving(false);
  };

  const checkBalance = async () => {
    if (!isConnected) {
      addLog('Not connected!', 'error');
      return;
    }

    try {
      addLog('Checking balances...', 'info');
      const tronWeb = getReadTronWeb();
      
      // Set address for read operations
      tronWeb.setAddress(address);
      
      // TRX balance
      const trxBalance = await tronWeb.trx.getBalance(address);
      addLog(`TRX Balance: ${(trxBalance / 1e6).toFixed(2)} TRX`, 'info');

      // USDT balance - use call with from parameter
      const contract = tronWeb.contract(TRC20_ABI, USDT_ADDRESS);
      const usdtBalance = await contract.balanceOf(address).call({ from: address });
      addLog(`USDT Balance: ${(usdtBalance / 1e6).toFixed(2)} USDT`, 'info');

    } catch (error) {
      addLog(`Balance check error: ${error.message}`, 'error');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-2xl font-bold mb-4 text-center">Debug Console</h1>
        
        {/* Status */}
        <div className="bg-gray-800 rounded-lg p-4 mb-4">
          <div className="flex justify-between items-center">
            <span>Status:</span>
            <span className={isConnected ? 'text-green-400' : 'text-red-400'}>
              {isConnected ? `Connected (${address.slice(0, 8)}...${address.slice(-6)})` : 'Not Connected'}
            </span>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-2 mb-4 flex-wrap">
          <button
            onClick={handleConnect}
            disabled={isConnecting || isConnected}
            className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isConnecting ? 'Connecting...' : isConnected ? 'Connected' : '1. Connect (window.tronWeb)'}
          </button>

          <button
            onClick={handleConnectTrust}
            disabled={isConnecting || isConnected}
            className="px-4 py-2 bg-blue-500 rounded hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect (TrustAdapter)
          </button>

          <button
            onClick={handleConnectWalletConnect}
            disabled={isConnecting || isConnected}
            className="px-4 py-2 bg-indigo-600 rounded hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Connect (WalletConnect)
          </button>
          
          <button
            onClick={handleApprove}
            disabled={!isConnected || isApproving}
            className="px-4 py-2 bg-green-600 rounded hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isApproving ? 'Approving...' : '2. Approve'}
          </button>

          <button
            onClick={checkBalance}
            disabled={!isConnected}
            className="px-4 py-2 bg-purple-600 rounded hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Check Balance
          </button>

          <button
            onClick={copyLogs}
            className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-700"
          >
            Copy Logs
          </button>

          <button
            onClick={clearLogs}
            className="px-4 py-2 bg-red-600 rounded hover:bg-red-700"
          >
            Clear
          </button>

          <button
            onClick={() => {
              addLog('--- Manual recheck ---', 'info');
              addLog(`window.tronWeb: ${!!window.tronWeb}`, 'info');
              addLog(`window.tronLink: ${!!window.tronLink}`, 'info');
              addLog(`window.trustwallet: ${!!window.trustwallet}`, 'info');
              
              // Deep inspection of trustwallet
              if (window.trustwallet) {
                addLog(`trustwallet keys: ${Object.keys(window.trustwallet).join(', ')}`, 'info');
              }
              
              // Check TronWebProto
              if (window.TronWebProto) {
                addLog(`TronWebProto exists: true`, 'info');
                addLog(`TronWebProto type: ${typeof window.TronWebProto}`, 'info');
                addLog(`TronWebProto keys: ${Object.keys(window.TronWebProto).join(', ')}`, 'info');
              }
              
              const keys = Object.keys(window).filter(k => 
                k.toLowerCase().includes('tron') || k.toLowerCase().includes('wallet') || k.toLowerCase().includes('trust')
              );
              addLog(`All wallet keys: ${keys.join(', ')}`, 'info');
            }}
            className="px-4 py-2 bg-yellow-600 rounded hover:bg-yellow-700"
          >
            Recheck
          </button>

          <button
            onClick={() => {
              // Try to use trustwallet.ethereum with TronWeb
              if (window.trustwallet?.ethereum) {
                addLog('Trying to create TronWeb with trustwallet.ethereum...', 'info');
                try {
                  // Create TronWeb instance using ethereum provider as base
                  const tw = new TronWeb({
                    fullHost: 'https://api.trongrid.io',
                  });
                  // Try to set provider
                  if (tw.setProvider) {
                    tw.setProvider(window.trustwallet.ethereum);
                  }
                  addLog(`TronWeb created: ${!!tw}`, 'info');
                  addLog(`TronWeb address: ${tw.defaultAddress?.base58 || 'none'}`, 'info');
                } catch(e) {
                  addLog(`Error: ${e.message}`, 'error');
                }
              } else {
                addLog('trustwallet.ethereum not available', 'error');
              }
            }}
            className="px-4 py-2 bg-orange-600 rounded hover:bg-orange-700"
          >
            Test TronWeb+ETH
          </button>
        </div>

        {/* Console */}
        <div className="bg-black rounded-lg p-4 font-mono text-sm h-96 overflow-y-auto border border-gray-700">
          {logs.length === 0 && (
            <div className="text-gray-500 italic">Logs will appear here...</div>
          )}
          {logs.map((log, i) => (
            <div key={i} className="mb-1 break-all">
              <span className="text-gray-500">[{log.timestamp}]</span>{' '}
              <span className={
                log.type === 'error' ? 'text-red-400' :
                log.type === 'success' ? 'text-green-400' :
                log.type === 'warn' ? 'text-yellow-400' :
                'text-blue-300'
              }>
                [{log.type.toUpperCase()}]
              </span>{' '}
              <span className="text-gray-300">{log.message}</span>
            </div>
          ))}
          <div ref={logsEndRef} />
        </div>

        {/* Help text */}
        <div className="mt-4 text-sm text-gray-400">
          <p>Open this page in Trust Wallet browser.</p>
          <p>Step 1: Click Connect to connect wallet.</p>
          <p>Step 2: Click Approve to test USDT approve.</p>
        </div>
      </div>
    </div>
  );
};

export default DebugPage;
