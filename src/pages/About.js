import certGst from '../assets/images/certificates/SKB GST CERTIFICATE.png';
import certMsme from '../assets/images/certificates/SKB MSME CERTIFICATE.png';
import workshopImg from '../assets/images/panels/IMG_20221111_112056.jpg'; // Placeholder for workshop

export const About = () => {
    return `
    <div style="padding-top: 80px;">
      <section class="section">
        <div class="container">
          <div class="about-content">
            <div class="about-text">
              <h2>About SKB Automation</h2>
              <p>SKB Automation is a premier provider of industrial automation solutions, dedicated to enhancing manufacturing efficiency and precision. With years of expertise in the field, we specialize in designing and manufacturing high-quality automated systems tailored to meet the unique needs of our clients.</p>
              <p>Our commitment to innovation and quality ensures that every project we undertake delivers superior performance and reliability. From complex plating lines to robust material handling systems, SKB Automation is your trusted partner in industrial progress.</p>
              
              <div style="margin-top: 2rem;">
                <h3 style="margin-bottom: 1rem;">Our Certifications</h3>
                <div style="display: flex; gap: 2rem; flex-wrap: wrap;">
                  <div style="text-align: center;">
                    <img src="${certGst}" alt="GST Certificate" style="height: 200px; border: 1px solid #ddd; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
                    <p style="margin-top: 0.5rem; font-weight: 600;">GST Registered</p>
                  </div>
                  <div style="text-align: center;">
                    <img src="${certMsme}" alt="MSME Certificate" style="height: 200px; border: 1px solid #ddd; box-shadow: 0 5px 15px rgba(0,0,0,0.1);">
                    <p style="margin-top: 0.5rem; font-weight: 600;">MSME Certified</p>
                  </div>
                </div>
              </div>
            </div>
            <div class="about-image">
              <img src="${workshopImg}" alt="SKB Automation Workshop" loading="lazy">
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="background: var(--bg-gray);">
        <div class="container">
          <h2 style="text-align: center; margin-bottom: 2rem;">Our Facility & Expertise</h2>
          <p style="text-align: center; max-width: 800px; margin: 0 auto 3rem;">
            Located in Bangalore, our manufacturing unit is equipped with the latest tools and machinery to fabricate heavy-duty automation systems.
            We adhere to strict quality control measures at every stage of production.
          </p>
        </div>
      </section>
    </div>
  `;
};
