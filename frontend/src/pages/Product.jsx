import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById as getStaticProductById } from '../data/products'
import { useCart } from '../context/CartContext'
import { fetchProductById } from '../services/api'

export default function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(getStaticProductById(id))
  const { addToCart } = useCart()
  const [quantity, setQuantity] = useState(1)
  const [showToast, setShowToast] = useState(false)
  const [loading, setLoading] = useState(!product)

  useEffect(() => {
    const getProduct = async () => {
      // If we already have the product from static data, we can still try to refresh it from DB
      // Or if we don't have it (it's a DB-only product), we fetch it.
      const data = await fetchProductById(id)
      if (data) {
        setProduct(data)
      }
      setLoading(false)
    }
    getProduct()
  }, [id])

  if (!product) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h2>Product Not Found</h2>
            <p>The product you're looking for doesn't exist.</p>
            <Link className="btn" to="/shop">Back to Shop</Link>
          </div>
        </div>
      </section>
    )
  }

  const handleAddToCart = () => {
    addToCart({ ...product, quantity })
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2200)
  }

  return (
    <section className="section">
      <div className="container">
        <div className="product-detail">
          <div className="product-detail-image scroll-reveal float-effect">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-detail-info scroll-reveal reveal-stagger">
            <p className="category">{product.category}</p>
            <h1 className="gold-glow">{product.name}</h1>
            <p className="description">{product.description}</p>
            <p className="price">{product.price.toLocaleString()} PKR</p>
            <p className="ingredients"><strong>Notes:</strong> {product.ingredients}</p>
            <p style={{ color: 'var(--text-muted)', marginBottom: '20px' }}>{product.details}</p>
            
            <div style={{ display: 'flex', gap: '20px', alignItems: 'center', marginBottom: '30px' }}>
              <div className="quantity-controls glass">
                <button className="magnetic-link" onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                <span>{quantity}</span>
                <button className="magnetic-link" onClick={() => setQuantity(quantity + 1)}>+</button>
              </div>
              <button className="add-to-cart magnetic-link" onClick={handleAddToCart}>
                Add to Cart
              </button>
            </div>

            <Link to="/shop" className="magnetic-link" style={{ color: 'var(--gold)', textDecoration: 'underline' }}>
              ← Back to Shop
            </Link>
          </div>
        </div>
      </div>

      {showToast && (
        <div className="toast show">Added to cart!</div>
      )}
    </section>
  )
}