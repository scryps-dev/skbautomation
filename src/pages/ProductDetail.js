import { assets } from '../utils/assets.js';

const productData = {
    plating: {
        title: 'Automated Plating Lines',
        description: 'Our Automated Electroless Nickel Plating (ENP) lines are engineered for high precision and efficiency. Featuring advanced control systems, they ensure consistent coating thickness and quality across large batches.',
        features: ['Fully Automated Control', 'High Throughput Capacity', 'Chemical Resistant Tanks', 'Precision Heating Systems'],
        images: assets.plating
    },
    transporters: {
        title: 'Transporters & Wagons',
        description: 'Heavy-duty transporters designed for seamless material handling in industrial environments. Our wagons are built to withstand rigorous use while maintaining smooth operation.',
        features: ['High Load Capacity', 'Smooth Operation', 'Custom Dimensions', 'Robust Steel Construction'],
        images: assets.transporters,
        videos: assets.videos
    },
    panels: {
        title: 'Industrial Panel Boards',
        description: 'Custom-designed control panels and distribution boards. We specialize in creating organized, safe, and reliable electrical solutions for complex automation systems.',
        features: ['Custom Layouts', 'High-Quality Components', 'Safety Interlocks', 'Easy Maintenance Access'],
        images: assets.panels
    }
};

export const ProductDetail = (category) => {
    const data = productData[category];

    if (!data) return `<div class="container" style="padding-top: 100px;"><h2>Product not found</h2></div>`;

    const imagesHtml = data.images.map(img => `
    <div class="gallery-item">
      <img src="${img}" alt="${data.title}" loading="lazy">
    </div>
  `).join('');

    // Only show videos for transporters for now
    const videosHtml = data.videos ? data.videos.map(vid => `
    <div class="gallery-item" style="grid-column: span 2;">
      <video controls style="width: 100%; height: 100%; object-fit: cover;">
        <source src="${vid}" type="video/mp4">
      </video>
    </div>
  `).join('') : '';

    return `
    <div style="padding-top: 80px;">
      <section class="section">
        <div class="container">
          <a href="/products" data-navigo style="display: inline-block; margin-bottom: 1rem; color: var(--primary-color);">← Back to Products</a>
          <h1 style="font-size: 3rem; margin-bottom: 1rem;">${data.title}</h1>
          <p style="font-size: 1.2rem; max-width: 800px; margin-bottom: 2rem;">${data.description}</p>
          
          <div style="background: var(--bg-gray); padding: 2rem; border-radius: 10px; margin-bottom: 3rem;">
            <h3 style="margin-bottom: 1rem;">Key Features</h3>
            <ul style="list-style: disc; padding-left: 1.5rem;">
              ${data.features.map(feature => `<li style="margin-bottom: 0.5rem;">${feature}</li>`).join('')}
            </ul>
          </div>

          <h3 style="margin-bottom: 1.5rem;">Gallery</h3>
          <div class="gallery-grid">
            ${videosHtml}
            ${imagesHtml}
          </div>
        </div>
      </section>
    </div>
  `;
};
