import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products, categories } from '../../data/products';
import './Products.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Avg. Customer Review' },
  { value: 'newest', label: 'Newest Arrivals' },
];

const Products = () => {
  const [searchParams] = useSearchParams();
  const [sort, setSort] = useState('featured');
  const [priceRange, setPriceRange] = useState([0, 2500]);
  const [selectedRating, setSelectedRating] = useState(0);
  const [showFilters, setShowFilters] = useState(false);

  const categoryParam = searchParams.get('category') || '';
  const searchParam = searchParams.get('search') || '';
  const badgeParam = searchParams.get('badge') || '';

  const filtered = useMemo(() => {
    let result = [...products];

    if (categoryParam) result = result.filter(p => p.category === categoryParam);
    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }
    if (badgeParam) result = result.filter(p => p.badge === badgeParam);
    result = result.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedRating > 0) result = result.filter(p => p.rating >= selectedRating);

    switch (sort) {
      case 'price-low': result.sort((a, b) => a.price - b.price); break;
      case 'price-high': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'newest': result.sort((a, b) => b.id - a.id); break;
      default: break;
    }

    return result;
  }, [categoryParam, searchParam, badgeParam, sort, priceRange, selectedRating]);

  const currentCategory = categories.find(c => c.id === categoryParam);
  const pageTitle = searchParam
    ? `Search: "${searchParam}"`
    : currentCategory?.name || badgeParam || 'All Products';

  return (
    <div className="products-page page-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <span>{pageTitle}</span>
        </nav>

        <div className="products-layout">
          {/* Sidebar Filters */}
          <aside className={`filters-sidebar ${showFilters ? 'filters-sidebar--open' : ''}`}>
            <div className="filters-sidebar__header">
              <h3>Filters</h3>
              <button className="filters-close" onClick={() => setShowFilters(false)}>✕</button>
            </div>

            {/* Categories */}
            <div className="filter-group">
              <h4 className="filter-group__title">Department</h4>
              <ul className="filter-list">
                <li>
                  <Link
                    to="/products"
                    className={`filter-link ${!categoryParam ? 'active' : ''}`}
                  >
                    All Products
                    <span className="filter-count">({products.length})</span>
                  </Link>
                </li>
                {categories.map(cat => {
                  const count = products.filter(p => p.category === cat.id).length;
                  return (
                    <li key={cat.id}>
                      <Link
                        to={`/products?category=${cat.id}`}
                        className={`filter-link ${categoryParam === cat.id ? 'active' : ''}`}
                      >
                        {cat.icon} {cat.name}
                        <span className="filter-count">({count})</span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Price Range */}
            <div className="filter-group">
              <h4 className="filter-group__title">Price</h4>
              <div className="price-filter">
                {[
                  [0, 25], [25, 50], [50, 100], [100, 300], [300, 2500]
                ].map(([min, max]) => (
                  <label key={`${min}-${max}`} className="price-option">
                    <input
                      type="radio"
                      name="price"
                      checked={priceRange[0] === min && priceRange[1] === max}
                      onChange={() => setPriceRange([min, max])}
                    />
                    <span>${min} - {max === 2500 ? '$2500+' : `$${max}`}</span>
                  </label>
                ))}
                <label className="price-option">
                  <input
                    type="radio"
                    name="price"
                    checked={priceRange[0] === 0 && priceRange[1] === 2500}
                    onChange={() => setPriceRange([0, 2500])}
                  />
                  <span>All prices</span>
                </label>
              </div>
            </div>

            {/* Rating */}
            <div className="filter-group">
              <h4 className="filter-group__title">Avg. Customer Review</h4>
              <div className="rating-filter">
                {[4, 3, 2, 1].map(stars => (
                  <label key={stars} className="rating-option">
                    <input
                      type="radio"
                      name="rating"
                      checked={selectedRating === stars}
                      onChange={() => setSelectedRating(stars)}
                    />
                    <span className="stars-display">
                      {'★'.repeat(stars)}{'☆'.repeat(5 - stars)}
                    </span>
                    <span>& Up</span>
                  </label>
                ))}
                <label className="rating-option">
                  <input
                    type="radio"
                    name="rating"
                    checked={selectedRating === 0}
                    onChange={() => setSelectedRating(0)}
                  />
                  <span>All ratings</span>
                </label>
              </div>
            </div>
          </aside>

          {/* Main content */}
          <div className="products-main">
            {/* Results bar */}
            <div className="results-bar">
              <div className="results-info">
                <button
                  className="filter-toggle-btn"
                  onClick={() => setShowFilters(true)}
                >
                  ☰ Filters
                </button>
                <span className="results-count">
                  {filtered.length} result{filtered.length !== 1 ? 's' : ''} for <strong>"{pageTitle}"</strong>
                </span>
              </div>
              <div className="sort-control">
                <label>Sort by:</label>
                <select value={sort} onChange={e => setSort(e.target.value)}>
                  {SORT_OPTIONS.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {filtered.length > 0 ? (
              <div className="products-grid fade-in">
                {filtered.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            ) : (
              <div className="no-results">
                <span className="no-results__icon">🔍</span>
                <h3>No results found</h3>
                <p>Try adjusting your search or filter criteria</p>
                <Link to="/products" className="btn-primary">Browse All Products</Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Overlay for mobile filters */}
      {showFilters && <div className="filters-overlay" onClick={() => setShowFilters(false)} />}
    </div>
  );
};

export default Products;
