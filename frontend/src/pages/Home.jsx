import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { products as staticProducts } from '../data/products'
import { fetchProducts } from '../services/api'


export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState(staticProducts.slice(0, 3))

  useEffect(() => {
    const getFeatured = async () => {
      const data = await fetchProducts()
      if (data && data.length > 0) {
        setFeaturedProducts(data.slice(0, 3))
      }
    }
    getFeatured()
  }, [])

  return (
    <>
      <section className="hero">
        <div className="mist-bg"></div>
        <div className="container">
          <div className="hero-grid">
            <div className="hero-copy scroll-reveal">
              <p className="badge">Luxury Perfumes</p>
              <h1 className="gold-glow">Unleash Your Signature Scent</h1>
              <p>Discover premium fragrance compositions designed for the modern muse. Beauty in every note, confidence in every moment.</p>
              <div className="hero-actions">
                <Link className="btn btn-shimmer" to="/shop">Shop Collection</Link>
                <Link className="btn-secondary btn-shimmer" to="/about">Our Story</Link>
              </div>
            </div>
            <div className="hero-image scroll-reveal float-effect">
              <img 
                src="/@fs/c:/Users/AS/Downloads/elegant perfume.webp" 
                alt="AimanPerfume elegant luxury perfume" 
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="products">
        <div className="container">
          <div className="section-title scroll-reveal">
            <h2 className="gold-glow">Featured Fragrances</h2>
            <p>Handpicked scents that embody elegance and allure.</p>
          </div>
          <div className="grid product-grid featured-grid reveal-stagger">
            {featuredProducts.map(product => {
              const productId = product._id || product.id;
              return (
                <article key={productId} className="product-card hover-zoom">
                  <Link to={`/product/${productId}`}>
                    <div className="image-wrap">
                      <img src={product.image} alt={product.name} loading="lazy" />
                    </div>
                    <div className="product-info">
                      <h3>{product.name}</h3>
                      <p>{product.description}</p>
                      <span className="price">{product.price.toLocaleString()} PKR</span>
                    </div>
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title scroll-reveal">
            <h2 className="gold-glow">Collections</h2>
            <p>Explore curated categories for every mood and moment.</p>
          </div>
          <div className="grid categories reveal-stagger">
            <Link to="/shop?category=Men" className="category-card hover-zoom scroll-reveal">
              <img src="/@fs/c:/Users/AS/Downloads/gibeon image.webp" alt="Men" className="category-bg" />
              <div className="category-content">
                <h3>Men</h3>
                <p>Wood, spice, and sharp elegance.</p>
              </div>
            </Link>
            <Link to="/shop?category=Women" className="category-card hover-zoom scroll-reveal">
              <img src="/@fs/c:/Users/AS/Downloads/perfume.imag.webp" alt="Women" className="category-bg" />
              <div className="category-content">
                <h3>Women</h3>
                <p>Floral grace with luxurious depth.</p>
              </div>
            </Link>
            <Link to="/shop?category=Unisex" className="category-card hover-zoom scroll-reveal">
              <img src="/@fs/c:/Users/AS/Downloads/stylo.perfume.webp" alt="Unisex" className="category-bg" />
              <div className="category-content">
                <h3>Unisex</h3>
                <p>Bold harmony for her and him.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <div className="section-title scroll-reveal">
            <h2 className="gold-glow">About AimanPerfume</h2>
            <p>A story of craftsmanship, elegance, and unforgettable scent.</p>
          </div>
          <div className="grid hero-grid scroll-reveal">
            <div className="about-content">
              <p className="badge">Brand Preview</p>
              <h3>Luxury reimagined for the modern fragrance lover.</h3>
              <p>At AimanPerfume, every bottle is crafted to deliver refined moments of indulgence. We blend premium ingredients, bold design, and understated glamour for a truly memorable signature.</p>
              <p>From luminous florals to rich oud accords, our collections honor both contemporary tastes and timeless luxury.</p>
            </div>
            <img 
              className="perfume-img float-effect" 
              src="/images/our-story.png" 
              alt="AimanPerfume Impression" 
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-title scroll-reveal">
            <h2 className="gold-glow">Testimonials</h2>
            <p>The fragrance experience that customers trust.</p>
          </div>
          <div className="grid product-grid reveal-stagger">
            <article className="product-card card-luxury">
              <div className="stars">★★★★★</div>
              <p>"AimanPerfume perfumes are the perfect balance of luxury and modern subtlety. Every spray feels like a special occasion."</p>
              <span className="author">Amara L.</span>
            </article>
            <article className="product-card card-luxury">
              <div className="stars">★★★★★</div>
              <p>"The packaging and scent quality are exceptional. It's my go-to choice for special evenings."</p>
              <span className="author">Cameron R.</span>
            </article>
            <article className="product-card card-luxury">
              <div className="stars">★★★★★</div>
              <p>"I've received so many compliments on my signature scent. Truly a game-changer."</p>
              <span className="author">Sofia M.</span>
            </article>
          </div>
        </div>
      </section>
    </>
  )
}