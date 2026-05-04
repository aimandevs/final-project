import { useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { products as staticProducts, getProductsByCategory } from '../data/products'
import { fetchProducts } from '../services/api'

export default function Shop() {
  const [searchParams] = useSearchParams()
  const categoryParam = searchParams.get('category')
  
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || 'All')
  const [sortBy, setSortBy] = useState('popularity')
  const [dbProducts, setDbProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true)
      const data = await fetchProducts()
      if (data && data.length > 0) {
        setDbProducts(data)
      }
      setLoading(false)
    }
    getProducts()
  }, [])

  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [categoryParam])

  // Use DB products if available, otherwise fallback to static products
  const productsToUse = dbProducts.length > 0 ? dbProducts : staticProducts

  const filteredProducts = selectedCategory === 'All' 
    ? productsToUse 
    : productsToUse.filter(p => p.category === selectedCategory)
  
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price
    if (sortBy === 'price-high') return b.price - a.price
    if (sortBy === 'popularity') return b.popularity - a.popularity
    return 0
  })

  return (
    <section className="section">
      <div className="container">
        <div className="section-title scroll-reveal">
          <h2 className="gold-glow">Shop Collection</h2>
          <p>Explore our curated fragrances for every personality.</p>
        </div>

        <div className="shop-filters" style={{ display: 'flex', gap: '20px', marginBottom: '40px', flexWrap: 'wrap' }}>
          <div className="filter-group" style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {['All', 'Men', 'Women', 'Unisex'].map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`magnetic-link ${selectedCategory === cat ? 'active' : ''}`}
                style={{
                  padding: '10px 20px',
                  border: selectedCategory === cat ? '1px solid var(--gold)' : '1px solid var(--border)',
                  color: selectedCategory === cat ? 'var(--gold)' : 'var(--text-muted)',
                  background: 'transparent',
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <select 
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="glass"
            style={{
              padding: '10px 20px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
              cursor: 'pointer'
            }}
          >
            <option value="popularity">Most Popular</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>

        <div className="grid product-grid reveal-stagger">
          {sortedProducts.map(product => {
            const productId = product._id || product.id;
            return (
              <article key={productId} className="product-card hover-zoom">
                <Link to={`/product/${productId}`}>
                  <img src={product.image} alt={product.name} loading="lazy" />
                  <div className="product-info">
                    <span style={{ color: 'var(--gold)', fontSize: '0.8rem', textTransform: 'uppercase' }}>
                      {product.category}
                    </span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <span className="price">{product.price.toLocaleString()} PKR</span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>

        {sortedProducts.length === 0 && (
          <div className="empty-state">
            <h2>No products found</h2>
            <p>Try selecting a different category.</p>
          </div>
        )}
      </div>
    </section>
  )
}