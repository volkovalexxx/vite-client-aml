import React from 'react';

const AMLSection = () => {
  const categories = [
    'Scam and fraudulent sources',
    'Sources without KYC',
    'Mixers',
    'Sanctions',
    'Dark market',
    'Stolen crypto',
    'Terrorism',
    'Gambling',
    'Illegal sources',
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-12 md:px-8 md:py-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16">
        AML Checker safeguards your crypto
      </h2>
      <div className="flex flex-wrap justify-center gap-3 md:gap-4">
        {categories.map((category, index) => (
          <div
            key={index}
            className="flex items-center gap-2 px-5 py-3 bg-[#FEF2F2] border border-[#FECACA] rounded-full hover:bg-[#FEE2E2] hover:border-[#FCA5A5] transition-all"
          >
            <img 
              src="/assets/image/fud.png" 
              alt="X" 
              className="w-4 h-4 flex-shrink-0"
            />
            <span className="text-base md:text-lg font-bold text-trust-black whitespace-nowrap">
              {category}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AMLSection;
