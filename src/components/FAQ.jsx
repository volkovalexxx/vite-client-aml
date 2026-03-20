import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'What is an AML check?',
      answer: 'An AML check is a tool that analyzes cryptocurrency transactions and wallets to ensure they comply with Anti-Money Laundering (AML) standards. We help keep cryptocurrencies safe and within regulatory requirements.',
    },
    {
      id: 2,
      question: 'How does an AML check work?',
      answer: 'Our service analyzes cryptocurrency transactions and wallets for suspicious or high-risk activity using algorithms that follow international AML standards. We verify the source of funds, their origin, and their final destination.',
    },
    {
      id: 3,
      question: 'How fast are AML checks performed?',
      answer: 'AML checks usually take from a few seconds to a few minutes, depending on the amount of data and the complexity of the transaction. Large volumes of transactions may take slightly longer.',
    },
    {
      id: 4,
      question: 'What happens if a transaction or wallet does not meet AML requirements?',
      answer: 'If a transaction or wallet does not meet AML standards, it will be flagged as high-risk, and a detailed report will be generated describing potential threats, such as suspicious sources of funding. In this case, any interaction with the wallet or transaction may result in issues such as funds being frozen or penalties imposed by cryptocurrency platforms.',
    },
    {
      id: 5,
      question: 'How can I find out if a transaction or wallet is risky?',
      answer: 'If a transaction or wallet is considered high-risk, you will receive an email with a detailed report on potential threats after submitting the form, including the source of funds and related addresses.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="max-w-[800px] mx-auto px-5 py-12 md:px-8 md:py-20">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-center mb-12 md:mb-16">
        Frequently asked questions
      </h2>
      <div className="flex flex-col">
        {faqs.map((faq, index) => (
          <div key={faq.id} className="flex flex-col">
            <button
              className="flex justify-between items-center py-6 text-left bg-transparent border-none cursor-pointer text-lg md:text-xl font-semibold text-trust-black hover:text-trust-blue-light transition-colors"
              onClick={() => toggleFAQ(index)}
            >
              <span className="flex-1">{faq.question}</span>
              <svg
                className={`w-5 h-5 transition-transform flex-shrink-0 ml-4 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
                viewBox="0 0 20 20"
                fill="none"
              >
                <path
                  d="M5 7.5L10 12.5L15 7.5"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            {openIndex === index && (
              <div className="pb-6 text-base md:text-lg text-light-black leading-relaxed animate-fadeIn">
                {faq.answer}
              </div>
            )}
            {index < faqs.length - 1 && <div className="h-px bg-gray-200"></div>}
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
