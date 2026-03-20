import React from 'react';

const Footer = () => {
  const footerLinks = [
    {
      title: 'Wallet',
      links: [
        { name: 'Mobile App', href: 'https://href.li/?https://trustwallet.com/download', external: true },
        { name: 'Browser Extension', href: 'https://href.li/?https://trustwallet.com/download', external: true },
      ],
    },
    {
      title: 'Features',
      links: [
        { name: 'Buy Crypto', href: 'https://href.li/?https://trustwallet.com/buy-crypto', external: true },
        { name: 'Swaps', href: 'https://href.li/?https://trustwallet.com/swap', external: true },
        { name: 'Staking', href: 'https://href.li/?https://trustwallet.com/staking', external: true },
        { name: 'NFTs', href: 'https://href.li/?https://trustwallet.com/nft', external: true },
        { name: 'Security', href: 'https://href.li/?https://trustwallet.com/security', external: true },
        { name: 'SWIFT: Smart Contract Wallet', href: 'https://href.li/?https://trustwallet.com/swift', external: true },
      ],
    },
    {
      title: 'Build',
      links: [
        { name: 'Developer Docs', href: 'https://href.li/?https://developer.trustwallet.com/developer/', external: true },
        { name: 'Wallet Core', href: 'https://href.li/?https://developer.trustwallet.com/developer/wallet-core', external: true },
        { name: 'Submit dApp', href: 'https://href.li/?https://developer.trustwallet.com/developer/listing-new-dapps', external: true },
        { name: 'Get assets listed', href: 'https://href.li/?https://developer.trustwallet.com/developer/listing-new-assets', external: true },
      ],
    },
    {
      title: 'Support',
      links: [
        { name: 'FAQ', href: 'https://href.li/?https://support.trustwallet.com/en/support/home', external: true },
        { name: 'Contact Us', href: 'https://href.li/?https://support.trustwallet.com/en/support/home', external: true },
      ],
    },
    {
      title: 'About',
      links: [
        { name: 'About Us', href: 'https://href.li/?https://trustwallet.com/about-us', external: true },
        { name: 'Careers', href: 'https://href.li/?https://trustwallet.com/careers', external: true },
        { name: 'Press Kit', href: 'https://href.li/?https://trustwallet.com/press', external: true },
        { name: 'Terms of Service', href: 'https://href.li/?https://trustwallet.com/terms-of-service', external: true },
        { name: 'Privacy Notice', href: 'https://href.li/?https://trustwallet.com/privacy-notice', external: true },
        { name: 'Cookie Preferences', href: '#', id: 'ot-sdk-btn', className: 'ot-sdk-show-settings !border-none !p-0 !text-mobileBodyMedium !leading-mobileBodyMedium tablet:!text-desktopBodyMedium tablet:!leading-desktopBodyMedium !bg-transparent' },
        { name: 'Cookie Notice', href: 'https://href.li/?https://trustwallet.com/cookie-notice', external: true },
        { name: 'Blog', href: 'https://href.li/?https://trustwallet.com/blog', external: true },
      ],
    },
  ];

  return (
    <footer className="default-transition rounded-[20px] p-5 footer-transition desktop:rounded-[30px] desktop:p-8 border border-[rgb(219,220,229)] bg-[rgb(244,244,247)] default-transition mx-auto grid w-full max-w-screen-max px-8 pb-12 pt-8 desktop:mb-10 desktop:grid-cols-[auto,2fr,1fr] desktop:grid-rows-[repeat(3,auto)] desktop:gap-y-8 desktop:!px-20 desktop:!py-12">
      {/* Links Section */}
      <ul className="mt-8 flex flex-wrap gap-6 desktop:col-start-2 desktop:col-end-4 desktop:row-start-1 desktop:mt-0 desktop:grid desktop:grid-cols-[repeat(6,1fr)] desktop:gap-7 desktop:justify-self-start footer-nav-grid">
        {footerLinks.map((section) => (
          <li key={section.title} className="w-fit max-w-[110px] desktop:max-w-none">
            <strong className="default-transition text-lightBlack font-inter text-mobileBodyMedium leading-mobileBodyMedium tablet:text-desktopBodyMedium tablet:leading-desktopBodyMedium">
              {section.title}
            </strong>
            <nav className="mt-4 grid gap-2">
              {section.links.map((link, index) => (
                <a
                  key={index}
                  id={link.id || ''}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  href={link.href}
                  className={`default-transition flex items-center gap-3 font-inter text-mobileBodyMedium leading-mobileBodyMedium tablet:text-desktopBodyMedium tablet:leading-desktopBodyMedium text-trustBlack hover:underline block ${link.className || ''}`}
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </li>
        ))}
        <li>
          <div className="flex justify-center gap-x-3 gap-y-5 tablet:gap-x-3">
            <img 
              alt="A-LIGN ISO 27701" 
              loading="lazy"
              width="58" 
              height="74" 
              decoding="async"
              className="h-auto w-[58px]"
              src="/assets/image/image.8354ab2c.svg"
            />
            <img 
              alt="A-LIGN ISO 27001"
              loading="lazy" 
              width="58" 
              height="74" 
              decoding="async"
              className="h-auto w-[58px]"
              src="/assets/image/image.7f0b3bc9.svg"
            />
          </div>
        </li>
      </ul>

      {/* Download Section */}
      <div className="mt-8 text-center desktop:col-start-2 desktop:row-start-2 desktop:row-end-4 desktop:mt-0 desktop:block desktop:text-left">
        <strong className="default-transition text-lightBlack font-inter text-mobileBodySmall leading-mobileBodySmall tablet:text-desktopBodySmall tablet:leading-desktopBodySmall">
          Download Trust Wallet
        </strong>
        <p className="default-transition text-lightBlack font-inter text-mobileBodySmall leading-mobileBodySmall tablet:text-desktopBodySmall tablet:leading-desktopBodySmall mb-4 mt-1">
          The most trusted &amp; secure crypto wallet.
        </p>
        <div className="flex max-w-[330px] flex-wrap gap-3 mx-auto desktop:max-w-none desktop:mx-0">
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 h-9 default-transition relative z-10 overflow-hidden flex items-center justify-center gap-3 rounded-full text-center text-mobileButton font-medium leading-mobileButton bg-transparent border text-trustBlue border-trustBlue hover:bg-trustBlue hover:text-trustWhite w-full !text-[13px] desktop:w-fit"
            href="https://href.li/?https://trustwallet.com/download"
          >
            Download for iOS
            <svg width="17" height="20" viewBox="0 0 17 20" fill="none" className="h-[18px] w-auto">
              <path d="M13.6264 10.8929C13.6048 8.48359 15.5992 7.31145 15.6904 7.25688C14.5609 5.61004 12.8101 5.38504 12.1949 5.36709C10.7245 5.21235 9.29817 6.24695 8.54914 6.24695C7.78515 6.24695 6.63169 5.38204 5.38853 5.40746C3.7888 5.43213 2.29222 6.35833 1.47142 7.7966C-0.22251 10.7292 1.04083 15.0388 2.66375 17.4092C3.47558 18.5702 4.42421 19.8664 5.66587 19.8208C6.88063 19.7707 7.33438 19.0464 8.80031 19.0464C10.2528 19.0464 10.6789 19.8208 11.9452 19.7916C13.2489 19.7707 14.0697 18.6255 14.8532 17.4541C15.7913 16.1235 16.1681 14.813 16.183 14.7457C16.1524 14.7353 13.6511 13.7807 13.6264 10.8929Z" style={{fill: '#0500ff'}}></path>
              <path d="M11.2914 3.51592C11.9447 2.69886 12.3918 1.58727 12.2677 0.459229C11.322 0.501091 10.1394 1.11333 9.4584 1.91245C8.85588 2.61663 8.31765 3.77084 8.45669 4.85627C9.51895 4.93551 10.6096 4.32028 11.2914 3.51592Z" style={{fill: '#0500ff'}}></path>
            </svg>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 h-9 default-transition relative z-10 overflow-hidden flex items-center justify-center gap-3 rounded-full text-center text-mobileButton font-medium leading-mobileButton bg-transparent border text-trustBlue border-trustBlue hover:bg-trustBlue hover:text-trustWhite w-full !text-[13px] desktop:w-fit"
            href="https://href.li/?https://trustwallet.com/download"
          >
            Download Extension
            <img alt="Chrome" loading="lazy" width="71" height="71" decoding="async" className="h-[18px] w-auto" src="/assets/image/raw.7dd85797.svg" />
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 h-9 default-transition relative z-10 overflow-hidden flex items-center justify-center gap-3 rounded-full text-center text-mobileButton font-medium leading-mobileButton bg-transparent border text-trustBlue border-trustBlue hover:bg-trustBlue hover:text-trustWhite w-full !text-[13px] desktop:w-fit"
            href="https://href.li/?https://trustwallet.com/download"
          >
            Download APK
            <svg width="20" height="23" viewBox="0 0 20 23" fill="none" className="h-[18px] w-auto text-trustBlue">
              <path fillRule="evenodd" clipRule="evenodd" d="M13.1661 2.03226L12.9174 2.39815C14.8051 3.25494 16.083 4.87765 16.083 6.73464H3.62062C3.62062 4.87765 4.89853 3.25494 6.7876 2.39815L6.53741 2.03226L6.28858 1.67167L5.73418 0.860934C5.6666 0.760914 5.69497 0.626695 5.79642 0.560918C5.89917 0.495053 6.03709 0.521407 6.10605 0.621428L6.70103 1.49008L6.95122 1.85457L7.20409 2.22572C8.00869 1.92171 8.90658 1.75195 9.85177 1.75195C10.7984 1.75195 11.6949 1.92171 12.4995 2.22572L12.7537 1.85457L13.6002 0.621428C13.6665 0.521407 13.8058 0.493753 13.9072 0.560918C14.0099 0.626695 14.0384 0.760914 13.9694 0.860934L13.4149 1.67167L13.1661 2.03226ZM3.62062 7.60078H3.71665H16.083V17.132C16.083 17.8887 15.4528 18.5046 14.6739 18.5046H13.6557C13.6908 18.6191 13.7111 18.7389 13.7111 18.8652V21.6093C13.7111 22.3266 13.112 22.9083 12.3737 22.9083C11.6368 22.9083 11.0391 22.3266 11.0391 21.6093V18.8652C11.0391 18.7389 11.058 18.6191 11.0918 18.5046H8.61176C8.64555 18.6191 8.66584 18.7389 8.66584 18.8652V21.6093C8.66584 22.3266 8.06682 22.9083 7.32988 22.9083C6.59286 22.9083 5.99384 22.3266 5.99384 21.6093V18.8652C5.99384 18.7389 6.01275 18.6191 6.04792 18.5046H5.03103C4.25214 18.5046 3.62062 17.8887 3.62062 17.132V7.60078ZM1.39463 7.60078C0.65632 7.60078 0.0585938 8.18254 0.0585938 8.89976V14.4603C0.0585938 15.1776 0.65632 15.7593 1.39463 15.7593C2.13157 15.7593 2.7293 15.1776 2.7293 14.4603V8.89976C2.7293 8.18254 2.13157 7.60078 1.39463 7.60078ZM16.9739 8.89976C16.9739 8.18254 17.5716 7.60078 18.31 7.60078C19.0469 7.60078 19.6446 8.18254 19.6446 8.89976V14.4603C19.6446 15.1776 19.0469 15.7593 18.31 15.7593C17.5716 15.7593 16.9739 15.1776 16.9739 14.4603V8.89976ZM6.09745 5.00125C5.72833 5.00125 5.42961 4.71049 5.42961 4.35126C5.42961 3.99203 5.72833 3.70262 6.09745 3.70262C6.4665 3.70262 6.76529 3.99203 6.76529 4.35126C6.76529 4.71049 6.4665 5.00125 6.09745 5.00125ZM10.7712 4.35126C10.7712 4.71049 11.07 5.00125 11.4391 5.00125C11.8081 5.00125 12.1069 4.71049 12.1069 4.35126C12.1069 3.99203 11.8081 3.70262 11.4391 3.70262C11.07 3.70262 10.7712 3.99203 10.7712 4.35126Z" fill="currentColor"></path>
            </svg>
          </a>
          <a
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 h-9 default-transition relative z-10 overflow-hidden flex items-center justify-center gap-3 rounded-full text-center text-mobileButton font-medium leading-mobileButton bg-transparent border text-trustBlue border-trustBlue hover:bg-trustBlue hover:text-trustWhite w-full !text-[13px] desktop:w-fit"
            href="https://href.li/?https://trustwallet.com/download"
          >
            Download for Android
            <img alt="Google Play" loading="lazy" width="86" height="77" decoding="async" className="h-[18px] w-auto" src="/assets/image/image.avif" />
          </a>
        </div>
      </div>

      {/* Logo Section */}
      <div className="mx-auto mt-8 self-center desktop:col-start-1 desktop:row-start-1 desktop:row-end-4 desktop:mt-0">
        {/* Mobile logo */}
        <div className="desktop:hidden flex flex-col items-center">
          <img src="/assets/image/footer-mobile-logo.png" alt="Trust Wallet" className="h-auto w-[293px]" />
        </div>
        {/* Desktop logo */}
        <div className="hidden desktop:block flex flex-col items-start">
          <img src="/assets/image/footer-text.png" alt="Trust Wallet" className="h-auto w-[180px] mr-24" />
          <svg width="39" height="43" viewBox="0 0 39 43" fill="none" xmlns="http://www.w3.org/2000/svg" exponent="92384" className="mt-4 h-auto w-[180px]"><path d="M0.710815 6.67346L19.4317 0.606445V42.6064C6.05944 37.0059 0.710815 26.2727 0.710815 20.207V6.67346Z" fill="#0500FF"></path><path d="M38.1537 6.67346L19.4329 0.606445V42.6064C32.8051 37.0059 38.1537 26.2727 38.1537 20.207V6.67346Z" fill="url(#paint0_linear_524_7586892384)"></path><defs><linearGradient id="paint0_linear_524_7586892384" x1="33.1809" y1="-2.33467" x2="19.115" y2="42.0564" gradientUnits="userSpaceOnUse"><stop offset="0.02" stopColor="#0000FF"></stop><stop offset="0.08" stopColor="#0094FF"></stop><stop offset="0.16" stopColor="#48FF91"></stop><stop offset="0.08" stopColor="#0094FF"></stop><stop offset="0.68" stopColor="#0038FF"></stop><stop offset="0.9" stopColor="#0500FF"></stop></linearGradient></defs></svg>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
