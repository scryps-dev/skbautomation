import certGst from '../assets/images/certificates/SKB GST CERTIFICATE.png';
import certMsme from '../assets/images/certificates/SKB MSME CERTIFICATE.png';
// Using a panel board image as a placeholder for company image if no specific building shot
import aboutImg from '../assets/images/panels/IMG_20221111_112056.jpg';

export const About = () => {
    return `
    <section id="about" class="section">
      <div class="container">
        <div class="about-content">
          <div class="about-text">
            <h2>About SKB Automation</h2>
            <p>SKB Automation is a premier provider of industrial automation solutions, dedicated to enhancing manufacturing efficiency and precision. With years of expertise in the field, we specialize in designing and manufacturing high-quality automated systems tailored to meet the unique needs of our clients.</p>
            <p>Our commitment to innovation and quality ensures that every project we undertake delivers superior performance and reliability. From complex plating lines to robust material handling systems, SKB Automation is your trusted partner in industrial progress.</p>
            
            <div class="certificates">
              <div class="cert-badge">
                <span>✓</span> GST Registered
              </div>
              <div class="cert-badge">
                <span>✓</span> MSME Certified
              </div>
            </div>
          </div>
          <div class="about-image">
            <img src="${aboutImg}" alt="SKB Automation Workshop" loading="lazy">
          </div>
        </div>
      </div>
    </section>
  `;
};
