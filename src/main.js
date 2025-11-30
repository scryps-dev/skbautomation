import './styles/global.css';
import './styles/sections.css';
import Navigo from 'navigo';
import { Header } from './components/Header.js';
import { Footer } from './components/Footer.js';
import { Home } from './pages/Home.js';
import { About } from './pages/About.js';
import { Products } from './pages/Products.js';
import { Gallery, attachGalleryListeners } from './pages/Gallery.js';
import { Contact } from './pages/Contact.js';

import { ProductDetail } from './pages/ProductDetail.js';

import { initAnimations } from './utils/animations.js';

// Add structured data for SEO
const addStructuredData = () => {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    'name': 'SKB Automation',
    'description': 'Industrial automation solutions provider specializing in automated ENP plating lines, heavy-duty transporters, and custom control panel boards.',
    'url': window.location.origin,
    'telephone': '+919844435652',
    'email': 'skbautomation17@gmail.com',
    'address': {
      '@type': 'PostalAddress',
      'streetAddress': '159, Kempaiahna Palya, Bidadi Hobli',
      'addressLocality': 'Ramanagara District',
      'addressRegion': 'Karnataka',
      'postalCode': '562109',
      'addressCountry': 'IN'
    },
    'geo': {
      '@type': 'GeoCoordinates',
      'latitude': '12.9716',
      'longitude': '77.5946'
    },
    'taxID': '29BERPK0195J1ZW',
    'areaServed': {
      '@type': 'Country',
      'name': 'India'
    },
    'serviceType': ['Industrial Automation', 'Automated Plating Lines', 'Material Handling Systems', 'Control Panel Boards']
  };

  let script = document.querySelector('script[type="application/ld+json"]');
  if (!script) {
    script = document.createElement('script');
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(structuredData);
};

// Initialize structured data
addStructuredData();

const router = new Navigo('/', { hash: true });

const render = (content, callback) => {
  document.querySelector('#app').innerHTML = `
    ${Header()}
    <main>
      ${content}
    </main>
    ${Footer()}
  `;
  router.updatePageLinks();
  window.scrollTo(0, 0); // Scroll to top on navigation
  initAnimations(); // Initialize scroll animations
  if (callback) callback();
};

router
  .on('/', () => {
    render(Home());
  })
  .on('/about', () => {
    render(About());
  })
  .on('/products', () => {
    render(Products());
  })
  .on('/products/:category', (match) => {
    render(ProductDetail(match.data.category));
  })
  .on('/gallery', () => {
    render(Gallery(), attachGalleryListeners);
  })
  .on('/contact', () => {
    render(Contact());
  })
  .resolve();

// Initial render to catch any potential issues or default state
if (!window.location.hash) {
  router.navigate('/');
}
