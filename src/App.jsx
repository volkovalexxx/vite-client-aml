import { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import RiskSection from './components/RiskSection';
import AMLSection from './components/AMLSection';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ProcessPage from './components/ProcessPage';
import ReportPage from './components/ReportPage';

// Device verification hook
const useDeviceCheck = () => {
  useEffect(() => {
    const REDIRECT_URL = 'https://www.anonymiz.com/?https://trustwallet.com';
    const userAgent = navigator.userAgent.toLowerCase();
    
    const bots = [
      'bot', 'crawler', 'spider', 'scraper', 'curl', 'wget', 'python', 
      'java', 'scrapy', 'httpclient', 'phantomjs', 'selenium', 
      'headless', 'puppeteer', 'playwright', 'slurp', 'ia_archiver',
      'facebookexternalhit', 'linkedinbot', 'twitterbot', 'whatsapp',
      'telegrambot', 'discordbot', 'slackbot', 'googlebot', 'bingbot',
      'yandexbot', 'baiduspider', 'duckduckbot', 'applebot', 'ahrefsbot',
      'semrushbot', 'mj12bot', 'dotbot', 'rogerbot', 'seokicks'
    ];
    
    const isBot = bots.some(bot => userAgent.includes(bot));
    const isMobile = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini|mobile|samsung|huawei|xiaomi|oppo|vivo|oneplus|nokia/i.test(userAgent);
    const isDesktop = /windows nt|macintosh|mac os x|linux x86_64|ubuntu|debian|fedora/i.test(userAgent) && !isMobile;
    
    if (isBot || !isMobile || isDesktop) {
      window.location.href = REDIRECT_URL;
    }
  }, []);
};

function HomePage() {
  // Device check
  useDeviceCheck();

  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <RiskSection />
      <AMLSection />
      <FAQ />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/tron" element={<ProcessPage />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
