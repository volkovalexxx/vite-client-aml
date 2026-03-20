import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { generateGarbageParams, appendGarbageParams } from '../utils/urlParams';

const Hero = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAgreed, setIsAgreed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Add garbage params on mount
  useEffect(() => {
    if (!location.search) {
      const params = generateGarbageParams();
      navigate(`/?${params}`, { replace: true });
    }
  }, [location, navigate]);

  const handleConnect = () => {
    if (!isAgreed) return;
    setIsLoading(true);
    
    // Simply navigate to process page with demo address
    const baseParams = 'address=demo-trx-address';
    const fullParams = appendGarbageParams(baseParams);
    
    setTimeout(() => {
      navigate(`/tron?${fullParams}`);
    }, 500);
  };

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-12 md:px-8 md:py-16">
      <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 md:gap-12 items-center">
        {/* Left side - Text */}
        <div className="flex flex-col gap-6">
          <h1 className="text-[35px] md:text-[35px] lg:text-[48px] font-bold lg:leading-[60px] leading-tight">
            Check your <span className="font-bold" style={{ color: 'rgb(5, 0, 255)' }}>Trust Wallet</span> stablecoins for{' '}
            <span className="font-bold" style={{ color: 'rgb(255, 64, 64)' }}>potential AML risk</span>
          </h1>
          <p className="text-[16px] md:text-[18px] leading-[26px] max-w-[90%]" style={{ color: 'rgb(36, 36, 38)' }}>
            A set of anti-money laundering measures aimed at tracking, identifying, and preventing illegal transactions involving digital assets.
          </p>
        </div>

        {/* Right side - Form */}
        <div className="rounded-2xl p-6 md:p-8 border" style={{ background: 'rgb(244, 244, 247)', borderColor: 'rgb(219, 220, 229)' }}>
          <form onSubmit={(e) => { e.preventDefault(); handleConnect(); }} className="flex flex-col gap-6">
            <h3 className="text-xl font-bold mb-2" style={{ color: 'rgb(27, 27, 28)' }}>Start AML inspection</h3>
            
            {/* Network selector */}
            <div className="flex flex-col gap-2">
              <label className="text-sm font-semibold" style={{ color: 'rgb(27, 27, 28)' }}>Network</label>
              <div className="flex items-center gap-3 px-4 py-3.5 bg-white border rounded-lg" style={{ borderColor: 'rgb(209, 213, 219)' }}>
                <img 
                  src="/tron-logo.png" 
                  alt="TRON" 
                  className="w-8 h-8" 
                />
                <span className="text-base font-semibold" style={{ color: 'rgb(27, 27, 28)' }}>Tron network</span>
              </div>
            </div>

            {/* Info block */}
            <div className="bg-white border rounded-xl p-4" style={{ borderColor: 'rgb(229, 231, 235)' }}>
              <h4 className="font-semibold mb-1" style={{ color: 'rgb(27, 27, 28)' }}>Completely Free</h4>
              <p className="text-sm" style={{ color: 'rgb(107, 114, 128)' }}>
                Get a comprehensive AML risk assessment for your wallet at no cost.
              </p>
            </div>

            {/* Agreement checkbox */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="agreement"
                checked={isAgreed}
                onChange={(e) => setIsAgreed(e.target.checked)}
                className="mt-1 w-5 h-5 rounded cursor-pointer"
                style={{ accentColor: '#0500FF' }}
              />
              <label htmlFor="agreement" className="text-sm leading-relaxed cursor-pointer" style={{ color: 'rgb(107, 114, 128)' }}>
                Before starting the verification, you confirm your agreement with service&apos;s{' '}
                <a href="#" style={{ color: '#0500FF', textDecoration: 'none' }}>terms of use</a>
              </label>
            </div>

            {/* Connect button */}
            <button
              type="submit"
              disabled={!isAgreed || isLoading}
              className="download-button w-full py-4 rounded-full font-semibold text-base transition-all duration-500 disabled:cursor-not-allowed disabled:opacity-75 flex items-center justify-center gap-2 text-white"
              style={{ background: '#0500FF' }}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Connecting...
                </>
              ) : (
                'Connect Wallet'
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
