import platingImg from '../assets/images/plating/IMG_20220113_142920.jpg';
import transporterImg from '../assets/images/transporters/IMG_20231004_121254.jpg';
import panelImg from '../assets/images/panels/IMG_20221111_153512.jpg';

export const Products = () => {
    return `
    <section id="products" class="section" style="background-color: var(--bg-gray);">
      <div class="container">
        <div style="text-align: center; max-width: 800px; margin: 0 auto 3rem;">
          <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-color);">Our Products & Services</h2>
          <p>We offer a comprehensive range of automation solutions designed to optimize your production processes.</p>
        </div>
        
        <div class="products-grid">
          <div class="product-card">
            <div class="product-image">
              <img src="${platingImg}" alt="Automated ENP Plating Line" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Automated Plating Lines</h3>
              <p>State-of-the-art Electroless Nickel Plating (ENP) lines designed for precision, consistency, and high throughput. Fully automated control systems ensure optimal coating quality.</p>
              <a href="#contact" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);">Learn More</a>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="${transporterImg}" alt="Industrial Transporter" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Transporters & Wagons</h3>
              <p>Robust material handling transporters and wagons built for heavy-duty industrial environments. Customizable designs to fit your specific workflow requirements.</p>
              <a href="#contact" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);">Learn More</a>
            </div>
          </div>

          <div class="product-card">
            <div class="product-image">
              <img src="${panelImg}" alt="Control Panel Board" loading="lazy">
            </div>
            <div class="product-info">
              <h3>Panel Boards</h3>
              <p>Custom-engineered electrical control panels and distribution boards. Designed for safety, reliability, and ease of maintenance in demanding industrial settings.</p>
              <a href="#contact" class="btn btn-outline" style="color: var(--primary-color); border-color: var(--primary-color);">Learn More</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
};
