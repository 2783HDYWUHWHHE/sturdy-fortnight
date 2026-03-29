import { useState, useMemo } from "react";
import ProductCard from "../components/ProductCard";
import { watches } from "../data/products";
import { Search } from "lucide-react";

export default function Watches() {
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("featured");

  const filteredProducts = useMemo(() => {
    let result = watches.filter((product) =>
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
      <section
        className="hero"
        style={{
          background: "linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%)",
        }}
      >
        <div className="hero-content">
          <h1>Vivo Watch Series</h1>
          <p>
            Smart wearables for active lifestyle. Track your health and stay
            connected.
          </p>
        </div>
      </section>

      <div className="container">
        <div className="product-actions">
          <div className="search-bar">
            <Search size={20} />
            <input
              type="text"
              placeholder="Search watches..."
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
              No watches found matching your search.
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
