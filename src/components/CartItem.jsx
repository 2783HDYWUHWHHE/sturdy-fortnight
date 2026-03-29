import { Minus as MinusIcon, Plus as PlusIcon, Trash2 as TrashIcon } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function CartItem({ item }) {
  const { updateQuantity, removeFromCart } = useCart();
  const { product, quantity, selectedStorage, selectedColor } = item;

  return (
    <div className="cart-item">
      <div className="cart-item-image">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="cart-item-details">
        <h3>{product.name}</h3>
        <p className="cart-item-specs">
          <span>{selectedStorage}</span> | <span>{selectedColor}</span>
        </p>
        <p className="cart-item-price">${product.price}</p>
        
        <div className="cart-item-actions">
          <div className="quantity-control">
            <button 
              onClick={() => updateQuantity(product.id, selectedStorage, selectedColor, quantity - 1)}
              aria-label="Decrease quantity"
            >
              <MinusIcon size={16} />
            </button>
            <span>{quantity}</span>
            <button 
              onClick={() => updateQuantity(product.id, selectedStorage, selectedColor, quantity + 1)}
              aria-label="Increase quantity"
            >
              <PlusIcon size={16} />
            </button>
          </div>
          
          <button 
            className="btn-remove"
            onClick={() => removeFromCart(product.id, selectedStorage, selectedColor)}
            aria-label="Remove item"
          >
            <TrashIcon size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
