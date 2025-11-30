export const Contact = () => {
  return `
    <section id="contact" class="section" style="background-color: var(--bg-gray);">
      <div class="container">
        <div style="text-align: center; margin-bottom: 3rem;">
          <h2 style="font-size: 2.5rem; margin-bottom: 1rem; color: var(--primary-color);">Contact Us</h2>
          <p>Get in touch with us for quotes, inquiries, or technical support.</p>
        </div>

        <div class="contact-container">
          <div class="contact-info">
            <div class="contact-item">
              <h4>Address</h4>
              <p>SKB AUTOMATION<br> 159,KEMPAIAHNA PALYA, <br>BIDADI HOBLI, RAMANAGARA DISTRICT, <br>Pin-562109, <br>GSTIN:-29BERPK0195J1ZW</p>
            </div>
            <div class="contact-item">
              <h4>Phone</h4>
              +91 9844435652<br>+91 8310349704
            </div>
            <div class="contact-item">
              <h4>Email</h4>
              <p>skbautomation17@gmail.com</p>
            </div>
          </div>

          <div class="contact-form">
            <form>
              <div class="form-group">
                <label for="name">Name</label>
                <input type="text" id="name" placeholder="Your Name" required>
              </div>
              <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" placeholder="Your Email" required>
              </div>
              <div class="form-group">
                <label for="message">Message</label>
                <textarea id="message" placeholder="How can we help you?" required></textarea>
              </div>
              <button type="submit" class="btn btn-primary" style="width: 100%;">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
};
