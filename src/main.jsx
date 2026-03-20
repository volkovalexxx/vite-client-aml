import React from 'react';
import ReactDOM from 'react-dom/client';
import { Buffer } from 'buffer';
import App from './App';
import './index.css';

// Device check - block bots and desktop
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
} else {
  // Polyfill Buffer for browser
  if (typeof window !== 'undefined' && !window.Buffer) {
    window.Buffer = Buffer;
  }

  ReactDOM.createRoot(document.getElementById('root')).render(
    <App />
  );
}
