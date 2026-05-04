import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-column-dark">
            <div className="footer-brand" style={{ alignItems: 'center' }}>
              <img src="/images/aiman_logo.png" alt="Aiman Perfume Logo" className="footer-logo-img" style={{ height: '60px' }} />
              <div className="brand-text-wrap">
                <span className="brand-aiman">Aiman</span>
                <span className="brand-perfume">Perfume</span>
              </div>
            </div>
            <p>Discover premium luxury fragrances crafted for modern confidence. Unleash your signature scent.</p>
          </div>
          
          <div className="footer-column-dark">
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/shop">Shop</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-column-dark">
            <h4>Collections</h4>
            <ul>
              <li><Link to="/shop?category=Men">Men</Link></li>
              <li><Link to="/shop?category=Women">Women</Link></li>
              <li><Link to="/shop?category=Unisex">Unisex</Link></li>
            </ul>
          </div>
          
          <div className="footer-column-dark">
            <h4>Contact</h4>
            <ul>
              <li>info@aimanperfume.com</li>
              <li>+92 300 1234567</li>
              <li> Lahore, Pakistan</li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <p>&copy; 2024 AimanPerfume. All rights reserved.</p>
      </div>
    </footer>
  )
}