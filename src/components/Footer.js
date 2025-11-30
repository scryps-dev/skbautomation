export const Footer = () => {
  const year = new Date().getFullYear();
  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-content">
          <div class="footer-col">
            <h4 style="background: var(--primary-gradient); -webkit-background-clip: text; -webkit-text-fill-color: transparent; display: inline-block;">SKB AUTOMATION</h4>
            <p style="color: #aaa; margin-top: 1rem;">Delivering excellence in industrial automation. Your partner for precision plating lines and material handling solutions.</p>
          </div>
          <div class="footer-col">
            <h4>Quick Links</h4>
            <ul class="footer-links">
              <li><a href="/" data-navigo>Home</a></li>
              <li><a href="/about" data-navigo>About Us</a></li>
              <li><a href="/products" data-navigo>Products</a></li>
              <li><a href="/gallery" data-navigo>Gallery</a></li>
              <li><a href="/contact" data-navigo>Contact</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Contact Us</h4>
            <ul class="footer-links">
              <li><span style="color: #888;">159, Kempaiahna Palya, Bidadi Hobli<br>Ramanagara District, Karnataka - 562109</span></li>
              <li><a href="tel:+919844435652">+91 9844435652</a></li>
              <li><a href="tel:+918310349704">+91 8310349704</a></li>
              <li><a href="mailto:skbautomation17@gmail.com">skbautomation17@gmail.com</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>&copy; ${year} SKB Automation. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
};
