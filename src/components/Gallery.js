// Importing a mix of images for the gallery
import img1 from '../assets/images/plating/IMG_20220113_142926.jpg';
import img2 from '../assets/images/transporters/IMG_20231004_121306.jpg';
import img3 from '../assets/images/panels/IMG_20221111_112058.jpg';
import img4 from '../assets/images/panels/IMG_20221111_154616.jpg';
import img5 from '../assets/images/transporters/IMG_20231004_122520.jpg';
import img6 from '../assets/images/plating/WhatsApp Image 2025-11-11 at 21.56.23.jpeg';

export const Gallery = () => {
    return `
    <section id="gallery" class="section">
      <div class="container">
        <div style="text-align: center; margin-bottom: 3rem;">
          <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-color);">Project Gallery</h2>
          <p>A glimpse into our recent installations and manufactured units.</p>
        </div>
        
        <div class="gallery-grid">
          <div class="gallery-item">
            <img src="${img1}" alt="Project 1" loading="lazy">
          </div>
          <div class="gallery-item">
            <img src="${img2}" alt="Project 2" loading="lazy">
          </div>
          <div class="gallery-item">
            <img src="${img3}" alt="Project 3" loading="lazy">
          </div>
          <div class="gallery-item">
            <img src="${img4}" alt="Project 4" loading="lazy">
          </div>
          <div class="gallery-item">
            <img src="${img5}" alt="Project 5" loading="lazy">
          </div>
          <div class="gallery-item">
            <img src="${img6}" alt="Project 6" loading="lazy">
          </div>
        </div>
      </div>
    </section>
  `;
};
