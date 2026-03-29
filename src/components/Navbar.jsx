import { Link } from "react-router-dom";
import { ShoppingCart, Search, Menu, X } from "lucide-react";
import { useState } from "react";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { getCartCount } = useCart();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <img 
            src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/10/Vivo_logo_2019.svg/200px-Vivo_logo_2019.svg.png" 
            alt="Vivo Logo" 
            className="navbar-logo-img"
          />
          <span className="logo-divider"></span>
          <span className="logo-text">Store</span>
        </Link>

        {/* Desktop Menu */}
        <div className="navbar-menu">
          <Link to="/" className="nav-link">
            Phones
          </Link>
          <Link to="/tablets" className="nav-link">
            Tablets
          </Link>
          <Link to="/watches" className="nav-link">
            Watches
          </Link>
        </div>

        <div className="navbar-actions">
          <button className="icon-btn" aria-label="Search">
            <Search size={20} />
          </button>
          <Link to="/cart" className="icon-btn cart-icon" aria-label="Cart">
            <ShoppingCart size={20} />
            {getCartCount() > 0 && (
              <span className="cart-badge">{getCartCount()}</span>
            )}
          </Link>
          <button
            className="icon-btn mobile-menu-btn"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="mobile-menu">
          <Link to="/" className="mobile-link" onClick={() => setIsOpen(false)}>
            Phones
          </Link>
          <Link
            to="/tablets"
            className="mobile-link"
            onClick={() => setIsOpen(false)}
          >
            Tablets
          </Link>
          <Link
            to="/watches"
            className="mobile-link"
            onClick={() => setIsOpen(false)}
          >
            Watches
          </Link>
        </div>
      )}
    </nav>
  );
}
