import React from 'react';

const RiskSection = () => {
  const risks = [
    {
      id: 1,
      title: 'Wallet freeze',
      description: 'You risk losing all of your funds at any time when using crypto exchanges, even unexpectedly',
      icon: '/assets/image/wallet.png',
    },
    {
      id: 2,
      title: 'Transaction freeze',
      description: 'Transaction may be blocked and funds won\'t reach recipient due to compliance checks or restrictions',
      icon: '/assets/image/trans.png',
    },
  ];

  return (
    <section className="max-w-[1200px] mx-auto px-5 py-12 md:px-8 md:py-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16">
        Risk of interacting with dirty crypto wallets
      </h2>
      <div className="grid md:grid-cols-2 gap-6 md:gap-8">
        {risks.map((risk) => (
          <div
            key={risk.id}
            className="bg-[rgb(244,244,247)] rounded-2xl p-8 md:p-10 flex flex-row items-center gap-6 border border-[rgb(219,220,229)]"
          >
            <div className="flex-shrink-0">
              <img src={risk.icon} alt={risk.title} className="w-20 h-20 md:w-24 md:h-24 object-contain" />
            </div>
            <div className="flex flex-col gap-2 flex-1">
              <h3 className="text-2xl md:text-3xl font-bold text-[#dc2626]">{risk.title}</h3>
              <p className="text-base md:text-lg text-light-black leading-relaxed">
                {risk.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default RiskSection;
