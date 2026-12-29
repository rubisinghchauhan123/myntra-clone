import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import { products, categories } from "../data/products";
import ProductCard from "../components/ProductCard";
import "../styles/Products.css";

const priceOptions = [
  { label: "All prices", value: 0 },
  { label: "Under ₹500", value: 500 },
  { label: "Under ₹1,000", value: 1000 },
  { label: "Under ₹2,000", value: 2000 },
  { label: "Under ₹5,000", value: 5000 },
];

export default function Products() {
  const [params, setParams] = useSearchParams();
  const categoryParam = params.get("category") || "All";
  const searchParam = params.get("search") || "";
  const [brandFilters, setBrandFilters] = useState([]);
  const [maxPrice, setMaxPrice] = useState(0);
  const [minimumRating, setMinimumRating] = useState(0);
  const [sortBy, setSortBy] = useState("Recommended");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [brandSearch, setBrandSearch] = useState("");
  const brands = [...new Set(products.map((product) => product.brand))].sort();
  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    value && value !== "All" ? next.set(key, value) : next.delete(key);
    setParams(next);
  };
  const clearFilters = () => {
    setBrandFilters([]);
    setMaxPrice(0);
    setMinimumRating(0);
    setParam("category", "All");
  };
  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesText =
        `${product.name} ${product.brand} ${product.category} ${product.type}`
          .toLowerCase()
          .includes(searchParam.toLowerCase());
      const matchesCategory =
        categoryParam === "All" || product.category === categoryParam;
      const matchesBrand =
        !brandFilters.length || brandFilters.includes(product.brand);
      const matchesPrice = !maxPrice || product.price <= maxPrice;
      return (
        matchesText &&
        matchesCategory &&
        matchesBrand &&
        matchesPrice &&
        product.rating >= minimumRating
      );
    });
    if (sortBy === "Price: low to high")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sortBy === "Price: high to low")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sortBy === "Customer rating")
      result = [...result].sort((a, b) => b.rating - a.rating);
    if (sortBy === "What's new")
      result = [...result].sort((a, b) => b.id - a.id);
    return result;
  }, [
    brandFilters,
    categoryParam,
    maxPrice,
    minimumRating,
    searchParam,
    sortBy,
  ]);

  return (
    <section className="catalog-page">
      <div className="catalog-breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>Shop</span>
        {categoryParam !== "All" && (
          <>
            <span>/</span>
            <b>{categoryParam}</b>
          </>
        )}
        {searchParam && (
          <>
            <span>/</span>
            <b>Search: “{searchParam}”</b>
          </>
        )}
      </div>
      <header className="catalog-heading">
        <div>
          <span className="eyebrow">FIND YOUR FEELING</span>
          <h1>
            {categoryParam === "All"
              ? "The style edit"
              : `${categoryParam} styles`}
            <em>.</em>
          </h1>
          <p>Good finds. Great fits. A little more you.</p>
        </div>
        <div className="catalog-art">
          <span>
            GOOD
            <br />
            THINGS
            <br />
            <i>LIVE HERE.</i>
          </span>
          <b>✳</b>
        </div>
      </header>
      <div className="catalog-toolbar">
        <span>
          <b>{filteredProducts.length}</b> pieces to love
        </span>
        <div className="toolbar-actions">
          <button
            className="filter-mobile"
            onClick={() => setFiltersOpen(!filtersOpen)}
          >
            <SlidersHorizontal size={15} /> Filters
          </button>
          <label>
            Sort by{" "}
            <select
              value={sortBy}
              onChange={(event) => setSortBy(event.target.value)}
            >
              <option>Recommended</option>
              <option>What's new</option>
              <option>Price: low to high</option>
              <option>Price: high to low</option>
              <option>Customer rating</option>
            </select>
          </label>
        </div>
      </div>
      <div className="catalog-layout">
        <aside
          className={`filter-sidebar ${filtersOpen ? "filters-visible" : ""}`}
        >
          <div className="filter-title">
            <h2>FILTERS</h2>
            <button onClick={clearFilters}>Clear all</button>
            <button
              className="filter-close"
              aria-label="Close filters"
              onClick={() => setFiltersOpen(false)}
            >
              <X />
            </button>
          </div>
          <div className="filter-group">
            <h3>Category</h3>
            {categories.map((category) => (
              <label className="filter-option" key={category}>
                <input
                  type="radio"
                  name="category"
                  checked={categoryParam === category}
                  onChange={() => setParam("category", category)}
                />
                <span>{category === "All" ? "All styles" : category}</span>
                <small>
                  {category === "All"
                    ? products.length
                    : products.filter((item) => item.category === category)
                        .length}
                </small>
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>Brand</h3>
            <div className="filter-search">
              <input
                placeholder="Find a brand"
                aria-label="Find a brand"
                value={brandSearch}
                onChange={(event) => setBrandSearch(event.target.value)}
              />
            </div>
            {brands
              .filter((brand) =>
                brand.toLowerCase().includes(brandSearch.toLowerCase()),
              )
              .map((brand) => (
                <label className="filter-option" key={brand}>
                  <input
                    type="checkbox"
                    checked={brandFilters.includes(brand)}
                    onChange={() =>
                      setBrandFilters((current) =>
                        current.includes(brand)
                          ? current.filter((item) => item !== brand)
                          : [...current, brand],
                      )
                    }
                  />
                  <span>{brand}</span>
                </label>
              ))}
          </div>
          <div className="filter-group">
            <h3>Price</h3>
            {priceOptions.map((option) => (
              <label className="filter-option" key={option.value}>
                <input
                  type="radio"
                  name="price"
                  checked={maxPrice === option.value}
                  onChange={() => setMaxPrice(option.value)}
                />
                <span>{option.label}</span>
              </label>
            ))}
          </div>
          <div className="filter-group">
            <h3>Customer rating</h3>
            {[0, 4, 3, 2].map((rating) => (
              <label className="filter-option" key={rating}>
                <input
                  type="radio"
                  name="rating"
                  checked={minimumRating === rating}
                  onChange={() => setMinimumRating(rating)}
                />
                <span>
                  {rating === 0 ? "All ratings" : `${rating}★ & above`}
                </span>
              </label>
            ))}
          </div>
        </aside>
        <div className="catalog-results">
          {searchParam && (
            <div className="search-result-note">
              Showing styles matching <strong>“{searchParam}”</strong>{" "}
              <button onClick={() => setParam("search", "")}>
                <X size={14} />
              </button>
            </div>
          )}
          {filteredProducts.length ? (
            <div className="catalog-grid">
              {filteredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          ) : (
            <div className="no-products">
              <span>✳</span>
              <h2>Nothing here just yet.</h2>
              <p>
                Try a different search or clear a filter to find your next
                favourite.
              </p>
              <button onClick={clearFilters}>Clear filters</button>
            </div>
          )}
        </div>
      </div>
      <button
        className={`mobile-filter-scrim ${filtersOpen ? "is-open" : ""}`}
        aria-label="Close filters"
        onClick={() => setFiltersOpen(false)}
      />
    </section>
  );
}
