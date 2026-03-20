import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { generateAMLReportPDF, downloadPDF, sharePDF } from '../utils/pdfGenerator';

const DEMO_ADDRESS = 'demo-trx-address';

const ReportPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { state } = location;
  // Use demo address always
  const address = DEMO_ADDRESS;

  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [isSharing, setIsSharing] = useState(false);

  // Generate report data with zero balances
  const generateReportData = () => {
    const now = new Date();
    const dateStr = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
    
    const riskPercent = parseFloat((0.3 + Math.random() * 29.5).toFixed(1));
    const exchangeMl = parseFloat((riskPercent * 0.4).toFixed(1));
    const s1 = parseFloat((riskPercent * 0.2).toFixed(1));
    const s2 = parseFloat((riskPercent * 0.13).toFixed(1));
    const s3 = parseFloat((riskPercent * 0.07).toFixed(1));
    const d1 = parseFloat((riskPercent * 0.07).toFixed(1));
    const d2 = parseFloat((riskPercent * 0.07).toFixed(1));
    const d3 = parseFloat((riskPercent * 0.06).toFixed(1));
    
    // Zero balances for demo
    const trxBalance = '0';
    const usdtBalance = '0';
    const transactionsIn = 0;
    const transactionsOut = 0;
    const totalTransactions = 0;
    const createTime = `${dateStr}, ${timeStr}`;
    
    return {
      walletAddress: address,
      riskPercentage: riskPercent,
      riskLevel: riskPercent <= 30 ? 'Low risk level' : riskPercent <= 69 ? 'Medium risk level' : 'High risk level',
      dateOfCreation: `${dateStr}, ${timeStr}`,
      walletCreated: createTime,
      trustedSources: {
        'Exchange With ML Risk': `${exchangeMl} %`,
        'Wallet Created': createTime,
        'TRX Balance': `${trxBalance} TRX`,
        'USDT Balance': `${usdtBalance} USDT`,
        'Transactions': `${totalTransactions} (${transactionsIn} In / ${transactionsOut} Out)`,
      },
      suspiciousSources: {
        'Exchange Unlicensed': `${s1} %`,
        'ATM': `${s2} %`,
        'Liquidity pools': `${s3} %`,
      },
      dangerousSources: {
        'Darknet Marketplace': `${d1} %`,
        'Mixer': `${d2} %`,
        'Illegal Service': `${d3} %`,
      },
    };
  };

  const [reportData, setReportData] = useState(null);

  useEffect(() => {
    setReportData(generateReportData());
  }, []);

  const getRiskColor = (percentage) => {
    if (percentage <= 30) return 'text-green-500';
    if (percentage <= 69) return 'text-orange-500';
    return 'text-red-500';
  };

  const getRiskBgColor = (percentage) => {
    if (percentage <= 30) return 'bg-green-50 border-green-200';
    if (percentage <= 69) return 'bg-orange-50 border-orange-200';
    return 'bg-red-50 border-red-200';
  };

  const getGaugeStrokeColor = (percentage) => {
    if (percentage <= 30) return '#22C55E';
    if (percentage <= 69) return '#f97316';
    return '#ef4444';
  };

  // Mock wallet stats for PDF generation
  const mockWalletStats = {
    trxBalance: 0,
    usdtBalance: 0,
    transactionCount: 0,
    transactionsIn: 0,
    transactionsOut: 0,
    createTime: new Date().toLocaleString('en-GB'),
  };

  const handleDownloadPdf = useCallback(async () => {
    if (!reportData) return;
    
    setIsDownloadingPdf(true);
    try {
      const doc = generateAMLReportPDF(reportData, mockWalletStats);
      const filename = `AML_Report_${address.slice(0, 8)}_${new Date().toISOString().slice(0, 10)}.pdf`;
      downloadPDF(doc, filename);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setIsDownloadingPdf(false);
    }
  }, [reportData, address]);

  const handleShare = useCallback(async () => {
    if (!reportData) return;
    
    setIsSharing(true);
    try {
      const doc = generateAMLReportPDF(reportData, mockWalletStats);
      const filename = `AML_Report_${address.slice(0, 8)}_${new Date().toISOString().slice(0, 10)}.pdf`;
      const result = await sharePDF(
        doc, 
        filename, 
        'AML Report - Trust Wallet',
        `AML report for wallet: ${address}`
      );
      
      if (result.method === 'download') {
        console.log('PDF downloaded as fallback for sharing');
      }
    } catch (error) {
      console.error('Error sharing PDF:', error);
      alert('Failed to share PDF. File has been downloaded instead.');
    } finally {
      setIsSharing(false);
    }
  }, [reportData, address]);

  if (!reportData) {
    return (
      <div className="min-h-screen bg-[#F4F4F7] font-inter flex flex-col items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#0500FF] border-t-transparent rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  const riskPercent = reportData.riskPercentage;
  const radius = 80;
  const centerX = 100;
  const centerY = 90;
  const startX = 20;
  const startY = 90;
  const angle = (riskPercent / 100) * Math.PI;
  const endX = centerX + radius * Math.cos(Math.PI - angle);
  const endY = centerY - radius * Math.sin(Math.PI - angle);
  const largeArcFlag = riskPercent > 50 ? 1 : 0;
  const gaugePath = `M ${startX} ${startY} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${endX} ${endY}`;

  return (
    <div className="min-h-screen bg-[#F4F4F7] font-inter">
      {/* Header with logo */}
      <header className="w-full py-4 flex justify-center border-b border-gray-100 bg-white">
        <img src="/assets/image/footer-mobile-logo.png" alt="Trust Wallet" className="h-8 md:h-10 w-auto" />
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 md:px-8 md:py-12 lg:px-12">
        <div className="lg:grid lg:grid-cols-2 lg:gap-6 lg:mb-6 mb-6 md:mb-8">
          <div className="space-y-4 md:space-y-6 lg:mb-0">
            {/* Risk block: gauge with percentage inside */}
            <div className={`${getRiskBgColor(riskPercent)} rounded-2xl border-2 p-6 md:p-8 lg:p-10 md:text-center mb-4 md:mb-6`}>
              <div className="flex md:flex-col items-center gap-4 md:gap-0">
                <div className="flex-shrink-0 md:w-full flex items-center justify-center md:mb-2">
                  <div className="relative inline-flex items-center justify-center">
                    <svg viewBox="0 0 200 100" className="w-48 h-24 md:w-56 md:h-28 lg:w-64 lg:h-32">
                      <path d="M 20 90 A 80 80 0 0 1 180 90" stroke="#E5E7EB" strokeWidth="16" fill="none" strokeLinecap="round" />
                      <path d={gaugePath} stroke={getGaugeStrokeColor(riskPercent)} strokeWidth="16" fill="none" strokeLinecap="round" />
                    </svg>
                    <span className="absolute inset-0 flex items-end justify-center pb-3 md:items-center md:pb-0 text-2xl md:text-4xl lg:text-4xl font-bold text-gray-900">
                      {riskPercent} %
                    </span>
                  </div>
                </div>
                <div className="flex-1 md:w-full md:flex md:flex-col md:items-center">
                  <div className={`text-base md:text-xl font-semibold mb-2 md:mb-4 ${getRiskColor(riskPercent)}`}>
                    {reportData.riskLevel}
                  </div>
                  <div className="flex justify-start md:justify-center items-center gap-2 md:gap-4 md:gap-6 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-green-500" />
                      <span className="text-xs md:text-sm text-gray-900">0 - 30</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-orange-500" />
                      <span className="text-xs md:text-sm text-gray-900">31 - 69</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <div className="w-2.5 h-2.5 md:w-3 md:h-3 rounded-full bg-red-500" />
                      <span className="text-xs md:text-sm text-gray-900">70 - 100</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* AML report: address */}
            <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 lg:p-8 border border-gray-100" style={{ marginBottom: '1.5rem' }}>
              <h2 className="text-lg md:text-xl font-semibold text-gray-900 mb-2">
                AML report for a wallet:
              </h2>
              <p className="text-base md:text-lg font-mono text-gray-900 break-all mb-4">
                {reportData.walletAddress}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 lg:p-8 border border-gray-100">
            <h3 className="text-lg md:text-xl font-semibold text-green-500 mb-4 md:mb-5">
              Trusted sources:
            </h3>
            <div className="space-y-3 md:space-y-4">
              {Object.entries(reportData.trustedSources).map(([label, value], index) => (
                <div key={label}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-4 py-2 lg:py-3">
                    <span className="text-sm md:text-base lg:text-lg text-gray-900">{label}:</span>
                    <span className="text-sm md:text-base lg:text-lg font-bold text-gray-900">{value}</span>
                  </div>
                  {index < Object.keys(reportData.trustedSources).length - 1 && <div className="border-t border-gray-200 mt-2" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-4 md:space-y-6 mb-20 md:mb-24">
          <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 lg:p-8 border border-gray-100">
            <h3 className="text-lg md:text-xl font-semibold text-orange-500 mb-4 md:mb-5">Suspicious sources:</h3>
            <div className="space-y-3 md:space-y-4">
              {Object.entries(reportData.suspiciousSources).map(([label, value], index) => (
                <div key={label}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-4 py-2 lg:py-3">
                    <span className="text-sm md:text-base lg:text-lg text-gray-900">{label}:</span>
                    <span className="text-sm md:text-base lg:text-lg font-bold text-gray-900">{value}</span>
                  </div>
                  {index < Object.keys(reportData.suspiciousSources).length - 1 && <div className="border-t border-gray-200 mt-2" />}
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-5 md:p-6 lg:p-8 border border-gray-100">
            <h3 className="text-lg md:text-xl font-semibold text-red-500 mb-4 md:mb-5">Dangerous sources:</h3>
            <div className="space-y-3 md:space-y-4">
              {Object.entries(reportData.dangerousSources).map(([label, value], index) => (
                <div key={label}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-4 py-2 lg:py-3">
                    <span className="text-sm md:text-base lg:text-lg text-gray-900">{label}:</span>
                    <span className="text-sm md:text-base lg:text-lg font-bold text-gray-900">{value}</span>
                  </div>
                  {index < Object.keys(reportData.dangerousSources).length - 1 && <div className="border-t border-gray-200 mt-2" />}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Floating buttons: Download PDF, Share, Home */}
        <div className="fixed right-4 md:right-8 bottom-8 flex flex-col gap-4 z-50">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={isDownloadingPdf}
            className="w-14 h-14 md:w-16 md:h-16 bg-[#0500FF] rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-75"
            aria-label="Download PDF"
          >
            {isDownloadingPdf ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            )}
          </button>
          <button
            type="button"
            onClick={handleShare}
            disabled={isSharing}
            className="w-14 h-14 md:w-16 md:h-16 bg-[#0500FF] rounded-full shadow-lg flex items-center justify-center hover:bg-blue-600 transition-colors disabled:opacity-75"
            aria-label="Share"
          >
            {isSharing ? (
              <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
              </svg>
            )}
          </button>
          <button
            onClick={() => navigate('/')}
            className="w-14 h-14 md:w-16 md:h-16 bg-gray-800 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-700 transition-colors"
            aria-label="Home"
          >
            <svg className="w-6 h-6 md:w-7 md:h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportPage;
