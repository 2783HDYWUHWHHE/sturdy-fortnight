import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { phones } from "../data/products";
import { Search } from "lucide-react";

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = phones.filter((product) =>
      product.name.toLowerCase().includes(searchTerm.toLowerCase()),
    );

    if (sortBy === "price-low") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result = [...result].sort((a, b) => b.price - a.price);
    }

    return result;
  }, [searchTerm, sortBy]);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-split">
          <div className="hero-content hero-text-left">
            <h1>VIVO X300 Ultra</h1>
            <p>
              The pinnacle of mobile innovation. 1.5-inch sensor, AI photography engine, titanium alloy body.
            </p>
            <a href="/product/vx300-ultra" className="btn btn-primary hero-btn">Shop Now</a>
          </div>
          <div className="hero-image">
            <img 
              src="https://fdn2.gsmarena.com/vv/bigpic/vivo-x200-ultra.jpg" 
              alt="Vivo X300 Ultra" 
              className="hero-phone-img"
            />
          </div>
        </div>
      </section>

      <div className="container">
        <div className="product-actions">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search phones..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="sort-by">
            <label htmlFor="sort">Sort by:</label>
            <select
              id="sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
            </select>
          </div>
        </div>

        <section className="product-grid">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
          {filteredProducts.length === 0 && (
            <div className="no-results">
              No phones found matching your search.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
