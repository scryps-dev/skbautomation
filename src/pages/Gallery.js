import { assets, getAllImages } from '../utils/assets.js';

export const Gallery = () => {
    // Simple client-side filtering logic
    // Since we are using vanilla JS strings, we'll render all tabs and toggle visibility with CSS/JS
    // For simplicity in this static string approach, we'll render everything and let the user filter via simple JS attached after render

    const allImages = getAllImages();

    return `
    <div style="padding-top: 80px;">
      <section id="gallery" class="section">
        <div class="container">
          <div style="text-align: center; margin-bottom: 3rem;">
            <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-color);">Project Gallery</h2>
            <p>Explore our extensive portfolio of automation solutions.</p>
            
            <div class="gallery-filters" style="margin-top: 2rem; display: flex; justify-content: center; gap: 1rem; flex-wrap: wrap;">
              <button class="btn btn-outline filter-btn active" data-filter="all" style="color: var(--text-dark); border-color: var(--text-dark);">All</button>
              <button class="btn btn-outline filter-btn" data-filter="plating" style="color: var(--text-dark); border-color: var(--text-dark);">Plating Lines</button>
              <button class="btn btn-outline filter-btn" data-filter="transporters" style="color: var(--text-dark); border-color: var(--text-dark);">Transporters</button>
              <button class="btn btn-outline filter-btn" data-filter="panels" style="color: var(--text-dark); border-color: var(--text-dark);">Panels</button>
            </div>
          </div>
          
          <div class="gallery-grid" id="gallery-grid">
            ${assets.plating.map(img => `<div class="gallery-item" data-category="plating"><img src="${img}" loading="lazy"></div>`).join('')}
            ${assets.transporters.map(img => `<div class="gallery-item" data-category="transporters"><img src="${img}" loading="lazy"></div>`).join('')}
            ${assets.panels.map(img => `<div class="gallery-item" data-category="panels"><img src="${img}" loading="lazy"></div>`).join('')}
          </div>
        </div>
      </section>
    </div>
    <script>
      // This script tag won't execute when injected via innerHTML. 
      // We need to attach listeners in the main render function or a side-effect.
    </script>
  `;
};

// Helper to attach listeners after render
export const attachGalleryListeners = () => {
    const buttons = document.querySelectorAll('.filter-btn');
    const items = document.querySelectorAll('.gallery-item');

    buttons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            buttons.forEach(b => {
                b.classList.remove('active');
                b.style.backgroundColor = 'transparent';
                b.style.color = 'var(--text-dark)';
            });
            // Add active to current
            btn.classList.add('active');
            btn.style.backgroundColor = 'var(--primary-color)';
            btn.style.color = 'white';

            const filter = btn.getAttribute('data-filter');

            items.forEach(item => {
                if (filter === 'all' || item.getAttribute('data-category') === filter) {
                    item.style.display = 'block';
                } else {
                    item.style.display = 'none';
                }
            });
        });
    });
};
