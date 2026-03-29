import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { products } from '../data/products';
import { ArrowLeft } from 'lucide-react';

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);

  const [selectedStorage, setSelectedStorage] = useState(product?.storage[0]);
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Product Not Found</h2>
        <button onClick={() => navigate('/')} className="btn btn-outline" style={{ marginTop: '20px' }}>
          Back to Store
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedStorage, selectedColor);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-detail">
      <div className="container">
        <button onClick={() => navigate(-1)} className="btn-back">
          <ArrowLeft size={20} /> Back
        </button>
        
        <div className="product-detail-grid">
          <div className="product-detail-image">
            <img src={product.image} alt={product.name} />
          </div>
          
          <div className="product-detail-info">
            <h1>{product.name}</h1>
            <p className="price">${product.price}</p>
            <p className="description">{product.description}</p>
            
            <div className="options">
              <div className="option-group">
                <h3>Storage</h3>
                <div className="radio-group">
                  {product.storage.map(size => (
                    <label 
                      key={size} 
                      className={`radio-label ${selectedStorage === size ? 'active' : ''}`}
                    >
                      <input 
                        type="radio" 
                        name="storage" 
                        value={size} 
                        checked={selectedStorage === size}
                        onChange={(e) => setSelectedStorage(e.target.value)}
                      />
                      {size}
                    </label>
                  ))}
                </div>
              </div>
              
              <div className="option-group">
                <h3>Color: {selectedColor}</h3>
                <div className="radio-group">
                  {product.colors.map(color => (
                    <label 
                      key={color} 
                      className={`radio-label ${selectedColor === color ? 'active' : ''}`}
                    >
                      <input 
                        type="radio" 
                        name="color" 
                        value={color} 
                        checked={selectedColor === color}
                        onChange={(e) => setSelectedColor(e.target.value)}
                      />
                      {color}
                    </label>
                  ))}
                </div>
              </div>

              <div className="option-group">
                <h3>Quantity</h3>
                <div className="quantity-selector">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>-</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)}>+</button>
                </div>
              </div>
            </div>
            
            <button 
              className={`btn btn-primary btn-block ${added ? 'btn-success' : ''}`}
              onClick={handleAddToCart}
            >
              {added ? 'Added to Cart ✓' : 'Add to Cart'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
