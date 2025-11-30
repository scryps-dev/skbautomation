import videoUrl from '../assets/videos/VID_20230801_122413.mp4';

export const Hero = () => {
  return `
    <section id="home" class="hero">
      <video class="hero-video" autoplay muted loop playsinline>
        <source src="${videoUrl}" type="video/mp4">
        Your browser does not support the video tag.
      </video>
      <div class="hero-overlay"></div>
      <div class="container hero-content">
        <h1 class="fade-up">Advanced Industrial Automation Solutions</h1>
        <p class="fade-up stagger-1">Specializing in Automated Plating Lines, Transporters, and Custom Panel Boards. Engineering excellence for your manufacturing needs.</p>
        <div class="hero-actions fade-up stagger-2">
          <a href="/products" class="btn btn-primary btn-hero" data-navigo>Explore Solutions</a>
          <a href="/contact" class="btn btn-outline" style="margin-left: 1rem;" data-navigo>Contact Us</a>
        </div>
      </div>
    </section>
  `;
};
