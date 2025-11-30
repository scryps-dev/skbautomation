export const Header = () => {
  return `
    <header class="header">
      <div class="container">
        <a href="#" class="logo">SKB Automation</a>
        <nav>
          <ul class="nav-links">
            <li><a href="/" data-navigo>Home</a></li>
            <li><a href="/about" data-navigo>About Us</a></li>
            <li><a href="/products" data-navigo>Products</a></li>
            <li><a href="/gallery" data-navigo>Gallery</a></li>
            <li><a href="/contact" data-navigo>Contact</a></li>
          </ul>
        </nav>
        <a href="/contact" class="btn btn-primary" data-navigo>Get a Quote</a>
      </div>
    </header>
  `;
};
