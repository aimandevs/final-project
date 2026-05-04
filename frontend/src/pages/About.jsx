export default function About() {
  return (
    <section className="section">
      <div className="mist-bg"></div>
      <div className="container">
        <div className="section-title scroll-reveal">
          <h2>About AimanPerfume</h2>
          <p>A story of craftsmanship, elegance, and unforgettable scent.</p>
        </div>

        <div className="grid hero-grid scroll-reveal">
          <div className="about-content">
            <p className="badge">Our Story</p>
            <h3>Luxury reimagined for the modern fragrance lover.</h3>
            <p>At AimanPerfume, every bottle is crafted to deliver refined moments of indulgence. We blend premium ingredients, bold design, and understated glamour for a truly memorable signature.</p>
            <p>From luminous florals to rich oud accords, our collections honor both contemporary tastes and timeless luxury. Our master perfumers combine ancient traditions with modern techniques to create scents that tell your unique story.</p>
            <p>Each fragrance is a journey — from the first note that captures attention to the lingering base that leaves a lasting impression. We believe a signature scent is more than a fragrance; it's an expression of identity.</p>
          </div>
          <img 
            className="perfume-img" 
            src="/images/our-story.png" 
            alt="Premium perfume brand showcase" 
            loading="lazy"
          />
        </div>

        <div className="grid feature-grid reveal-stagger" style={{ marginTop: '80px' }}>
          <article className="feature-card glass hover-lift">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="feature-info">
              <h3>Quality</h3>
              <p>Only the finest ingredients from around the world make it into our bottles, ensuring a scent that lingers and captivates.</p>
            </div>
          </article>

          <article className="feature-card glass hover-lift">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 8V12L14 14" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="feature-info">
              <h3>Craftsmanship</h3>
              <p>Each scent is carefully crafted by master perfumers with decades of experience, blending tradition with modern artistry.</p>
            </div>
          </article>

          <article className="feature-card glass hover-lift">
            <div className="feature-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 17L12 22L22 17" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12L12 17L22 12" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="feature-info">
              <h3>Sustainability</h3>
              <p>We're committed to ethical sourcing and environmentally conscious packaging, preserving nature's beauty for future generations.</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}