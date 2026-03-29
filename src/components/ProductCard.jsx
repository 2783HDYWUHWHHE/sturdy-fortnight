import { Link } from "react-router-dom";

function PhoneSVG({ name, color1 = "#1428A0", color2 = "#0d1a7f" }) {
  const svg = `data:image/svg+xml,${encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 500">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:${color1}"/>
          <stop offset="100%" style="stop-color:${color2}"/>
        </linearGradient>
        <linearGradient id="screen" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#1a1a2e"/>
          <stop offset="100%" style="stop-color:#16213e"/>
        </linearGradient>
      </defs>
      <rect x="50" y="20" width="200" height="420" rx="30" fill="url(#bg)" stroke="#333" stroke-width="2"/>
      <rect x="60" y="50" width="180" height="360" rx="8" fill="url(#screen)"/>
      <circle cx="150" cy="35" r="5" fill="#222"/>
      <circle cx="150" cy="440" r="3" fill="#444"/>
      <circle cx="150" cy="180" r="35" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="2"/>
      <circle cx="150" cy="180" r="25" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1.5"/>
      <circle cx="150" cy="180" r="15" fill="rgba(255,255,255,0.08)"/>
      <text x="150" y="240" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="18" font-weight="bold" opacity="0.9">${name}</text>
      <text x="150" y="265" text-anchor="middle" fill="white" font-family="Arial,sans-serif" font-size="11" opacity="0.5">ZEISS Optics</text>
      <rect x="130" y="430" width="40" height="4" rx="2" fill="#555"/>
    </svg>
  `)}`;
  return svg;
}

export default function ProductCard({ product }) {
  const colorMap = {
    "vx100-pro": ["#2c3e85", "#1a237e"],
    "vx100-ultra": ["#1b1b2f", "#0f0f23"],
    "vx200-pro": ["#0d47a1", "#01579b"],
    "vx200-ultra": ["#263238", "#1a1a2e"],
    "vx300-pro": ["#4a148c", "#311b92"],
    "vx300-ultra": ["#b71c1c", "#880e4f"],
  };

  const [c1, c2] = colorMap[product.id] || ["#1428A0", "#0d1a7f"];
  const fallbackSvg = PhoneSVG({ name: product.name.replace("Vivo ", ""), color1: c1, color2: c2 });

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} className="product-image-container">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
          onError={(e) => { e.target.src = fallbackSvg; }}
        />
      </Link>
      <div className="product-info">
        <h3 className="product-name">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>
        <p className="product-price">${product.price}</p>
        <Link to={`/product/${product.id}`} className="btn btn-primary btn-block">
          View Details
        </Link>
      </div>
    </div>
  );
}
