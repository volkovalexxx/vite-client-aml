import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import Header from './Header';
import RiskSection from './RiskSection';
import AMLSection from './AMLSection';
import FAQ from './FAQ';
import Footer from './Footer';
import { appendGarbageParams } from '../utils/urlParams';

const DEMO_ADDRESS = 'demo-trx-address';

const ProcessPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const hasAddedGarbageParams = useRef(false);

  // Steps state
  const [step1Completed, setStep1Completed] = useState(false);
  const [step2Completed, setStep2Completed] = useState(false);
  const [getReportReady, setGetReportReady] = useState(false);
  
  // Loading states
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isConfirmLoading, setIsConfirmLoading] = useState(false);
  const [isReportLoading, setIsReportLoading] = useState(false);

  // Add garbage params on mount (only once)
  useEffect(() => {
    if (hasAddedGarbageParams.current) return;
    
    const address = searchParams.get('address');
    if (address) {
      const currentParams = searchParams.toString();
      const newParams = appendGarbageParams(currentParams);
      
      if (newParams !== currentParams) {
        hasAddedGarbageParams.current = true;
        setSearchParams(new URLSearchParams(newParams), { replace: true });
      }
    }
  }, [searchParams, setSearchParams]);

  // Initial load - simulate connection delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setStep1Completed(true);
      setIsInitialLoading(false);
    }, 2000);
    
    return () => clearTimeout(timer);
  }, []);

  // Handle confirm terms
  const handleConfirmTerms = () => {
    setIsConfirmLoading(true);
    
    // Simulate loading for a few seconds
    setTimeout(() => {
      setIsConfirmLoading(false);
      setStep2Completed(true);
      
      // Auto-start report loading
      setIsReportLoading(true);
      
      setTimeout(() => {
        setIsReportLoading(false);
        setGetReportReady(true);
      }, 3000);
    }, 3000);
  };

  // Go to report page
  const goToReportPage = () => {
    navigate('/report', { 
      state: { 
        address: DEMO_ADDRESS,
      } 
    });
  };

  const steps = [
    { id: 1, title: 'Connect wallet', description: 'Please connect your Trust Wallet to proceed.', completedDescription: 'Your wallet has been successfully connected' },
    { id: 2, title: 'Confirm the terms of use', description: 'Please review the terms of use and confirm your acceptance to proceed.', completedDescription: 'Terms of use confirmed' },
    { id: 3, title: 'Inspection results', description: 'We generate and send a report on your wallet\'s transactions' },
  ];

  const completedCount = [step1Completed, step2Completed, getReportReady].filter(Boolean).length;
  const progress = (completedCount / steps.length) * 100;

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <div className="home-content">
        <section className="max-w-[1200px] mx-auto px-5 py-12 md:px-8 md:py-16">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-12 items-start">
            <div className="flex flex-col gap-6">
              <h1 className="text-[35px] md:text-[35px] lg:text-[48px] font-bold lg:leading-[60px] leading-tight">
                Check your web3 wallet for <span style={{ color: 'rgb(5, 0, 255)' }}>dirty stablecoins</span>
              </h1>
              <p className="text-[16px] md:text-[18px] leading-[26px] max-w-[90%]" style={{ color: 'rgb(36, 36, 38)' }}>
                A set of anti-money laundering measures aimed at tracking, identifying, and preventing illegal
                transactions involving digital assets.
              </p>
            </div>
            <div className="rounded-2xl p-6 md:p-8 border" style={{ background: 'rgb(244, 244, 247)', borderColor: 'rgb(219, 220, 229)' }}>
              <div className="mb-4">
                <h4 className="text-xl font-bold mb-2" style={{ color: 'rgb(27, 27, 28)' }}>Start AML inspection</h4>
                <p className="text-sm mb-4" style={{ color: 'rgb(107, 114, 128)' }}>
                  Verification is in progress, <b>do not close the page</b>
                </p>
                <div className="w-full rounded-full h-2 mb-4" style={{ background: '#E5E7EB' }}>
                  <div className="h-2 rounded-full transition-all duration-300" style={{ width: `${progress}%`, background: '#0500FF' }} />
                </div>
                <div className="mb-6">
                  <span className="text-xs block mb-1" style={{ color: 'rgb(107, 114, 128)' }}>Report wallet address (entered by you):</span>
                  <span className="text-sm font-mono break-all" style={{ color: 'rgb(27, 27, 28)' }}>{DEMO_ADDRESS}</span>
                </div>
                <div className="space-y-6 relative">
                  {steps.map((step, index) => {
                    let isCompleted = false;
                    if (step.id === 1) isCompleted = step1Completed;
                    if (step.id === 2) isCompleted = step2Completed;
                    if (step.id === 3) isCompleted = getReportReady;
                    
                    let isActive = false;
                    if (step.id === 1) isActive = !step1Completed;
                    if (step.id === 2) isActive = step1Completed && !step2Completed;
                    if (step.id === 3) isActive = step2Completed && !getReportReady;
                    
                    let showButton = false;
                    let showLoader = false;
                    let buttonText = '';
                    
                    if (step.id === 1 && !step1Completed) {
                      showLoader = true;
                    }
                    if (step.id === 2 && step1Completed && !step2Completed && !isConfirmLoading) {
                      showButton = true;
                      buttonText = 'Confirm terms of use';
                    }
                    if (step.id === 2 && isConfirmLoading) {
                      showLoader = true;
                    }
                    if (step.id === 3) {
                      if (isReportLoading) showLoader = true;
                      else if (getReportReady) {
                        showButton = true;
                        buttonText = 'Get report';
                      }
                    }
                    
                    return (
                      <div key={step.id} className="flex items-start gap-4 relative">
                        {index < steps.length - 1 && (
                          <div className="absolute left-[11px] top-6 w-0.5 z-0" style={{ height: 'calc(100% + 0rem)', background: isCompleted ? '#22C55E' : '#E5E7EB' }} />
                        )}
                        <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center border-2 transition-all relative z-10 bg-white ${
                          isCompleted ? 'border-green-500 text-green-500' : isActive ? 'border-[#0500FF]' : 'border-gray-300'
                        }`}>
                          {isCompleted && (
                            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-4 h-4">
                              <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" fill="currentColor" />
                            </svg>
                          )}
                          {!isCompleted && step.id === 3 && isReportLoading && (
                            <div className="w-3 h-3 border-2 border-[#0500FF] border-t-transparent rounded-full animate-spin" style={{ width: '12px', height: '12px', minWidth: '12px', minHeight: '12px', boxSizing: 'border-box', flexShrink: 0 }} />
                          )}
                        </div>
                        <div className="flex-1">
                          <h5 className="font-semibold mb-1" style={{ color: 'rgb(27, 27, 28)' }}>{step.title}</h5>
                          <p className="text-sm mb-2" style={{ color: 'rgb(107, 114, 128)' }}>
                            {isCompleted && step.completedDescription ? step.completedDescription : step.description}
                            {!isCompleted && step.id === 3 && isReportLoading && <span className="ml-2" style={{ color: '#0500FF' }}> Loading...</span>}
                          </p>
                          
                          {/* Step 1 - Initial loading */}
                          {step.id === 1 && showLoader && (
                            <div className="flex items-center gap-3 py-3">
                              <div className="w-5 h-5 border-2 border-[#0500FF] border-t-transparent rounded-full animate-spin" style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px', boxSizing: 'border-box', flexShrink: 0 }} />
                              <span className="text-sm" style={{ color: '#0500FF' }}>Connecting wallet...</span>
                            </div>
                          )}
                          
                          {/* Step 2 - Confirm button or loading */}
                          {step.id === 2 && (
                            <>
                              {isConfirmLoading && (
                                <div className="flex items-center gap-3 py-3">
                                  <div className="w-5 h-5 border-2 border-[#0500FF] border-t-transparent rounded-full animate-spin" style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px', boxSizing: 'border-box', flexShrink: 0 }} />
                                  <span className="text-sm" style={{ color: '#0500FF' }}>Processing agreement...</span>
                                </div>
                              )}
                              {showButton && (
                                <button 
                                  type="button" 
                                  onClick={handleConfirmTerms} 
                                  className="download-button w-full py-3 px-4 rounded-full font-semibold text-base transition-all duration-500 text-white flex items-center justify-center gap-2" 
                                  style={{ background: '#0500FF' }}
                                >
                                  {buttonText}
                                </button>
                              )}
                            </>
                          )}
                          
                          {/* Step 3 - Report loading or Get Report button */}
                          {step.id === 3 && showLoader && (
                            <div className="flex items-center gap-3 py-3">
                              <div className="w-5 h-5 border-2 border-[#0500FF] border-t-transparent rounded-full animate-spin" style={{ width: '20px', height: '20px', minWidth: '20px', minHeight: '20px', boxSizing: 'border-box', flexShrink: 0 }} />
                              <span className="text-sm" style={{ color: '#0500FF' }}>Generating report...</span>
                            </div>
                          )}
                          {step.id === 3 && showButton && (
                            <button 
                              type="button" 
                              onClick={goToReportPage} 
                              className="download-button w-full py-3 px-4 rounded-full font-semibold text-base transition-all duration-500 text-white flex items-center justify-center gap-2" 
                              style={{ background: '#0500FF' }}
                            >
                              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M14 2H6C5.46957 2 4.96086 2.21071 4.58579 2.58579C4.21071 2.96086 4 3.46957 4 4V20C4 20.5304 4.21071 21.0391 4.58579 21.4142C4.96086 21.7893 5.46957 22 6 22H18C18.5304 22 19.0391 21.7893 19.4142 21.4142C19.7893 21.0391 20 20.5304 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                              </svg>
                              {buttonText}
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
        <RiskSection />
        <AMLSection />
        <FAQ />
        <Footer />
      </div>
    </div>
  );
};

export default ProcessPage;
