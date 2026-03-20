import { useState } from 'react';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const navItems = [
    { name: 'Wallet', href: '#' },
    { name: 'Features', href: '#' },
    { name: 'Build', href: '#' },
    { name: 'Support', href: '#' },
    { name: 'About', href: '#' },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-50 w-full max-w-full bg-white transition-all duration-500" style={{ height: '99.67px', paddingTop: '28.335px', paddingBottom: '28.335px' }}>
      {/* Mobile Header Bar */}
      <div className={`relative z-20 flex h-[43px] items-center justify-between transition-all duration-500 lg:hidden ${isMobileMenuOpen ? 'bg-[#F4F4F7]' : 'bg-white'}`} style={{ paddingLeft: '1.25rem', paddingRight: '1.25rem' }}>
        <a href="/" className="mr-auto flex items-center gap-3 text-base font-inter leading-[1.125rem] text-[#1B1B1C] hover:underline">
          <img src="/assets/image/logo-mobile.png" alt="Trust Wallet" className="w-[39px] h-[43px]" />
        </a>
        <button
          className={`flex w-10 flex-col gap-1.5 transition-all duration-300 ${isMobileMenuOpen ? 'w-8 rotate-90' : ''}`}
          onClick={toggleMobileMenu}
        >
          <span className={`block h-[3px] w-full rounded-sm bg-[#0500FF] transition-all duration-300 ${isMobileMenuOpen ? 'translate-y-[9px] rotate-45' : ''}`}></span>
          <span className={`block h-[3px] w-full rounded-sm bg-[#0500FF] transition-all duration-200 ${isMobileMenuOpen ? 'opacity-0' : ''}`}></span>
          <span className={`block h-[3px] w-full rounded-sm bg-[#0500FF] transition-all duration-300 ${isMobileMenuOpen ? '-translate-y-[9px] -rotate-45' : ''}`}></span>
        </button>
      </div>

      {/* Desktop Header */}
      <div className="z-20 h-[43px] items-center justify-between hidden lg:flex" style={{ paddingLeft: '1.25rem', paddingRight: '1.25rem' }}>
        <a href="/" className="mr-auto flex items-center gap-3 text-base font-inter leading-[1.125rem] text-[#1B1B1C] hover:underline">
          <span className="text-2xl font-bold text-[#0500FF]">Trust Wallet</span>
        </a>
        <div className="flex items-center">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="cursor-pointer px-5 py-[0.625rem] text-xs font-medium leading-[0.875rem] text-[#242426] opacity-100 transition-all duration-500 hover:underline"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#"
            className="download-button relative z-10 ml-6 flex h-9 items-center justify-center gap-3 overflow-hidden rounded-full bg-[#0500FF] px-5 py-2.5 text-center text-base font-medium leading-[0.9375rem] text-white transition-all duration-500"
          >
            Download
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
