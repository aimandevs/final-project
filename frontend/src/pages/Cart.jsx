import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart()

  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <h2>Your Cart is Empty</h2>
            <p>Looks like you haven't added any fragrances yet.</p>
            <Link className="btn" to="/shop">Start Shopping</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-title scroll-reveal">
          <h2>Shopping Cart</h2>
          <p>Review your selected fragrances.</p>
        </div>

        <div className="grid" style={{ gridTemplateColumns: '1fr 400px', gap: '60px' }}>
          <div className="cart-items">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Price</th>
                  <th>Quantity</th>
                  <th>Total</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {cart.map(item => (
                  <tr key={item.id}>
                    <td>
                      <div className="cart-item">
                        <img src={item.image} alt={item.name} />
                        <div>
                          <h4>{item.name}</h4>
                          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>{item.category}</p>
                        </div>
                      </div>
                    </td>
                    <td><span className="price">{item.price.toLocaleString()} PKR</span></td>
                    <td>
                      <div className="quantity-controls">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                    </td>
                    <td><span className="price">{(item.price * item.quantity).toLocaleString()} PKR</span></td>
                    <td>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{ color: 'var(--text-muted)', padding: '8px' }}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="cart-summary scroll-reveal">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>{cartTotal.toLocaleString()} PKR</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span>{cartTotal.toLocaleString()} PKR</span>
            </div>
            <Link to="/checkout" className="btn" style={{ display: 'block', textAlign: 'center', marginTop: '30px' }}>
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}