import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('samsung-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('samsung-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity, selectedStorage, selectedColor) => {
    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.product.id === product.id && 
                  item.selectedStorage === selectedStorage && 
                  item.selectedColor === selectedColor
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.product.id === product.id && 
          item.selectedStorage === selectedStorage && 
          item.selectedColor === selectedColor
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity, selectedStorage, selectedColor }];
    });
  };

  const removeFromCart = (productId, selectedStorage, selectedColor) => {
    setCart((prevCart) => 
      prevCart.filter((item) => 
        !(item.product.id === productId && 
          item.selectedStorage === selectedStorage && 
          item.selectedColor === selectedColor)
      )
    );
  };

  const updateQuantity = (productId, selectedStorage, selectedColor, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, selectedStorage, selectedColor);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.product.id === productId && 
        item.selectedStorage === selectedStorage && 
        item.selectedColor === selectedColor
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + item.product.price * item.quantity, 0);
  };

  const getCartCount = () => {
    return cart.reduce((count, item) => count + item.quantity, 0);
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, getCartTotal, getCartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
