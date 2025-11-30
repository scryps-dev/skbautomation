import { Hero } from '../components/Hero.js';
import platingImg from '../assets/images/plating/IMG_20220113_142920.jpg';
import transporterImg from '../assets/images/transporters/IMG_20231004_121254.jpg';
import panelImg from '../assets/images/panels/IMG_20221111_153512.jpg';

export const Home = () => {
  return `
    ${Hero()}
    
    <section class="section">
      <div class="container">
        <div class="fade-up section-header">
          <h2 class="section-title">Our Expertise</h2>
          <p class="section-subtitle">Delivering cutting-edge automation solutions for modern industry.</p>
        </div>

        <div class="products-grid">
          <div class="product-card fade-up stagger-1">
            <div class="product-image">
              <img src="${platingImg}" alt="Plating Lines" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Automated Plating Lines</h3>
              <p>High-precision ENP lines for consistent quality.</p>
              <a href="/products/plating" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);" data-navigo>View Details</a>
            </div>
          </div>

          <div class="product-card fade-up stagger-2">
            <div class="product-image">
              <img src="${transporterImg}" alt="Transporters" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Transporters</h3>
              <p>Heavy-duty material handling solutions.</p>
              <a href="/products/transporters" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);" data-navigo>View Details</a>
            </div>
          </div>

          <div class="product-card fade-up stagger-3">
            <div class="product-image">
              <img src="${panelImg}" alt="Panel Boards" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Panel Boards</h3>
              <p>Custom control panels for industrial safety.</p>
              <a href="/products/panels" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);" data-navigo>View Details</a>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background: var(--bg-off-white);">
      <div class="container">
        <div class="fade-up section-header">
          <h2 class="section-title">Why Choose SKB Automation?</h2>
          <div class="features-grid">
            <div class="feature-card fade-up stagger-1">
              <h3>Precision Engineering</h3>
              <p>Our systems are built with exacting standards to ensure consistent, high-quality output for your manufacturing lines.</p>
            </div>
            <div class="feature-card fade-up stagger-2">
              <h3>Custom Solutions</h3>
              <p>We don't believe in one-size-fits-all. Every transporter, plating line, and panel is tailored to your specific facility needs.</p>
            </div>
            <div class="feature-card fade-up stagger-3">
              <h3>Reliable Support</h3>
              <p>From installation to maintenance, our team provides ongoing support to keep your operations running smoothly.</p>
            </div>
          </div>
          <div class="fade-up cta-container">
            <a href="/contact" class="btn btn-primary" data-navigo>Get a Quote Today</a>
          </div>
        </div>
      </div>
    </section>
  `;
};
