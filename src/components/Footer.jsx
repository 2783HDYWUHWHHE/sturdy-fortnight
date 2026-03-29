export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>Products</h4>
          <ul>
            <li>Smartphones</li>
            <li>Tablets</li>
            <li>Watches</li>
            <li>Accessories</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>Support</h4>
          <ul>
            <li>Contact Us</li>
            <li>Product Support</li>
            <li>Order Support</li>
            <li>Your Account</li>
          </ul>
        </div>
        <div className="footer-section">
          <h4>About Us</h4>
          <ul>
            <li>About Samsung</li>
            <li>Careers</li>
            <li>Investors</li>
            <li>Newsroom</li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Samsung Store Demo. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
