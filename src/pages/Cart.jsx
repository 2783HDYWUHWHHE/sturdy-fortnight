import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import CartItem from '../components/CartItem';
import { ShoppingBag } from 'lucide-react';

export default function Cart() {
  const { cart, getCartTotal, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
          <ShoppingBag size={64} color="#ccc" style={{ marginBottom: '20px' }} />
          <h2>Your cart is empty</h2>
          <p style={{ marginTop: '10px', color: '#666' }}>Looks like you haven't added any items to your cart yet.</p>
          <Link to="/" className="btn btn-primary" style={{ marginTop: '30px', display: 'inline-block' }}>
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <div className="container">
        <h1>Your Cart</h1>
        
        <div className="cart-grid">
          <div className="cart-items">
            {cart.map((item, index) => (
              <CartItem key={`${item.product.id}-${item.selectedStorage}-${item.selectedColor}-${index}`} item={item} />
            ))}
            
            <div className="cart-actions-bottom">
              <button className="btn btn-outline" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </div>
          
          <div className="cart-summary">
            <h3>Order Summary</h3>
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getCartTotal().toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Estimated Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Estimated Taxes</span>
              <span>${(getCartTotal() * 0.08).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            
            <hr />
            
            <div className="summary-row total">
              <span>Total</span>
              <span>${(getCartTotal() * 1.08).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            
            <Link to="/checkout" className="btn btn-primary btn-block checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
