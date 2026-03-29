import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle } from 'lucide-react';

export default function Checkout() {
  const { cart, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiryDate: '',
    cvv: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      clearCart();
    }, 2000);
  };

  if (isSuccess) {
    return (
      <div className="checkout-success">
        <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
          <CheckCircle size={80} color="#28a745" style={{ marginBottom: '20px' }} />
          <h2>Order Placed Successfully!</h2>
          <p style={{ marginTop: '10px', color: '#666' }}>Thank you for shopping at Samsung Store.</p>
          <p>Your order details and receipt have been emailed to {formData.email}</p>
          <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '30px' }}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  if (cart.length === 0 && !isSuccess) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Invalid Checkout Attempt</h2>
        <p>Your cart is empty.</p>
        <button onClick={() => navigate('/')} className="btn btn-primary" style={{ marginTop: '20px' }}>
          Back to Store
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1>Secure Checkout</h1>
        
        <div className="checkout-grid">
          <div className="checkout-form">
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="firstName">First Name</label>
                    <input type="text" id="firstName" name="firstName" required value={formData.firstName} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="lastName">Last Name</label>
                    <input type="text" id="lastName" name="lastName" required value={formData.lastName} onChange={handleInputChange} />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input type="email" id="email" name="email" required value={formData.email} onChange={handleInputChange} />
                </div>
              </div>
              
              <div className="form-section">
                <h3>Shipping Address</h3>
                <div className="form-group">
                  <label htmlFor="address">Address</label>
                  <input type="text" id="address" name="address" required value={formData.address} onChange={handleInputChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input type="text" id="city" name="city" required value={formData.city} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="zipCode">ZIP Code</label>
                    <input type="text" id="zipCode" name="zipCode" required value={formData.zipCode} onChange={handleInputChange} />
                  </div>
                </div>
              </div>
              
              <div className="form-section">
                <h3>Payment Details</h3>
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input type="text" id="cardNumber" name="cardNumber" required placeholder="XXXX XXXX XXXX XXXX" value={formData.cardNumber} onChange={handleInputChange} />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="expiryDate">Expiry Date</label>
                    <input type="text" id="expiryDate" name="expiryDate" required placeholder="MM/YY" value={formData.expiryDate} onChange={handleInputChange} />
                  </div>
                  <div className="form-group">
                    <label htmlFor="cvv">CVV</label>
                    <input type="text" id="cvv" name="cvv" required placeholder="XXX" value={formData.cvv} onChange={handleInputChange} />
                  </div>
                </div>
              </div>
              
              <button type="submit" className="btn btn-primary btn-block checkout-submit" disabled={isSubmitting}>
                {isSubmitting ? 'Processing...' : `Pay $${(getCartTotal() * 1.08).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`}
              </button>
            </form>
          </div>
          
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            
            <div className="checkout-items">
              {cart.map((item, index) => (
                <div key={index} className="checkout-item">
                  <div className="checkout-item-details">
                    <span>{item.quantity}x {item.product.name}</span>
                    <span className="specs">{item.selectedStorage} | {item.selectedColor}</span>
                  </div>
                  <span>${(item.product.price * item.quantity).toLocaleString()}</span>
                </div>
              ))}
            </div>
            
            <hr />
            
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${getCartTotal().toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-row">
              <span>Taxes</span>
              <span>${(getCartTotal() * 0.08).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
            
            <hr />
            
            <div className="summary-row total">
              <span>Total</span>
              <span>${(getCartTotal() * 1.08).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
