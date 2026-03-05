import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import ThemeSwitcher from '../ThemeSwitcher/ThemeSwitcher';
import { categories } from '../../data/products';
import './Navbar.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const { wishlist } = useWishlist();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery) params.set('search', searchQuery);
    if (selectedCategory !== 'all') params.set('category', selectedCategory);
    navigate(`/products?${params.toString()}`);
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      {/* Top bar */}
      <div className="navbar__top">
        <div className="container navbar__top-inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <span className="logo-text">ShopNow</span>
            <span className="logo-dot">.com</span>
          </Link>

          {/* Search */}
          <form className="navbar__search" onSubmit={handleSearch}>
            <select
              className="search-category"
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
            >
              <option value="all">All</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
            <input
              type="text"
              className="search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-btn" aria-label="Search">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              </svg>
            </button>
          </form>

          {/* Nav actions */}
          <div className="navbar__actions">
            <ThemeSwitcher />

            <Link to="/login" className="nav-action">
              <span className="nav-action__label">Hello, Sign in</span>
              <span className="nav-action__main">Account ▾</span>
            </Link>

            <Link to="/wishlist" className="nav-action nav-action--icon">
              <span className="icon-badge-wrapper">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                {wishlist.length > 0 && <span className="badge-count">{wishlist.length}</span>}
              </span>
              <span className="nav-action__main">Wishlist</span>
            </Link>

            <Link to="/cart" className="nav-action nav-action--cart">
              <span className="icon-badge-wrapper">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4zM3 6h18M16 10a4 4 0 01-8 0"/>
                </svg>
                <span className="badge-count cart-count">{cartCount}</span>
              </span>
              <span className="nav-action__main">Cart</span>
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button className="mobile-menu-btn" onClick={() => setMenuOpen(prev => !prev)} aria-label="Menu">
            <span className={`hamburger ${menuOpen ? 'open' : ''}`} />
          </button>
        </div>
      </div>

      {/* Category bar */}
      <div className="navbar__categories">
        <div className="container">
          <nav className="categories-nav">
            <Link to="/products" className="cat-link cat-link--all">All Products</Link>
            {categories.map(cat => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="cat-link"
              >
                {cat.icon} {cat.name}
              </Link>
            ))}
            <Link to="/products?badge=Deal" className="cat-link cat-link--deal">🔥 Today's Deals</Link>
          </nav>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="mobile-menu">
          <form className="mobile-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="mobile-search-input"
            />
            <button type="submit" className="btn-primary">Go</button>
          </form>
          <div className="mobile-links">
            <Link to="/login" onClick={() => setMenuOpen(false)}>Sign In / Account</Link>
            <Link to="/wishlist" onClick={() => setMenuOpen(false)}>Wishlist ({wishlist.length})</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)}>Cart ({cartCount})</Link>
            <Link to="/products" onClick={() => setMenuOpen(false)}>All Products</Link>
            {categories.map(cat => (
              <Link key={cat.id} to={`/products?category=${cat.id}`} onClick={() => setMenuOpen(false)}>
                {cat.icon} {cat.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
