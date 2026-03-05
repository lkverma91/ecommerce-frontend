import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import StarRating from '../../components/StarRating/StarRating';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products, reviews } from '../../data/products';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === parseInt(id));
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [toast, setToast] = useState(null);

  if (!product) {
    return (
      <div className="page-wrapper container">
        <div className="not-found">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/products" className="btn-primary">Browse Products</Link>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const productReviews = reviews[product.id] || [];
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 2500);
  };

  const handleAddToCart = () => {
    addToCart(product, quantity);
    showToast(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/cart');
  };

  return (
    <div className="product-detail page-wrapper">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to={`/products?category=${product.category}`} style={{ textTransform: 'capitalize' }}>
            {product.category}
          </Link>
          <span>›</span>
          <span>{product.name}</span>
        </nav>

        {/* Main detail */}
        <div className="product-detail__main">
          {/* Images */}
          <div className="product-detail__images">
            <div className="image-thumbnails">
              {(product.images || [product.image]).map((img, i) => (
                <button
                  key={i}
                  className={`thumbnail ${selectedImage === i ? 'active' : ''}`}
                  onClick={() => setSelectedImage(i)}
                >
                  <img src={img} alt={`View ${i + 1}`} />
                </button>
              ))}
            </div>
            <div className="main-image-wrap">
              <img
                src={(product.images || [product.image])[selectedImage]}
                alt={product.name}
                className="main-image"
              />
              {product.badge && (
                <span className={`badge ${
                  product.badge === 'Best Seller' ? 'badge-green' :
                  product.badge === 'New' ? 'badge-orange' : 'badge-red'
                }`}>
                  {product.badge}
                </span>
              )}
              <button
                className={`detail-wishlist-btn ${isInWishlist(product.id) ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
                title={isInWishlist(product.id) ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {isInWishlist(product.id) ? '❤️' : '🤍'}
              </button>
            </div>
          </div>

          {/* Info */}
          <div className="product-detail__info">
            <h1 className="product-detail__name">{product.name}</h1>

            <div className="product-detail__meta">
              <StarRating rating={product.rating} reviewCount={product.reviewCount} size="md" />
            </div>

            <div className="product-detail__price-block">
              {discount > 0 && (
                <span className="price-deal-badge">-{discount}% off</span>
              )}
              <div className="price-row">
                <span className="detail-price">${product.price.toFixed(2)}</span>
                {discount > 0 && (
                  <span className="detail-price-orig">
                    M.R.P.: <s>${product.originalPrice.toFixed(2)}</s>
                  </span>
                )}
              </div>
              {discount > 0 && (
                <p className="price-save-msg">
                  You save: ${(product.originalPrice - product.price).toFixed(2)} ({discount}%)
                </p>
              )}
            </div>

            {/* Features */}
            <div className="product-detail__features">
              <h3>About this item</h3>
              <ul>
                {product.features.map((f, i) => <li key={i}>{f}</li>)}
              </ul>
            </div>

            {/* Shipping info */}
            <div className="product-detail__shipping-info">
              {product.freeShipping && (
                <div className="shipping-row">
                  <span className="shipping-label">FREE Delivery</span>
                  <span className="shipping-date">by Friday, March 7</span>
                </div>
              )}
              <div className="shipping-row">
                <span className="shipping-label">Availability:</span>
                <span className={product.inStock ? 'in-stock' : 'out-stock'}>
                  {product.inStock ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
          </div>

          {/* Buy box */}
          <div className="product-detail__buy-box">
            <div className="buy-box-price">
              <span>${product.price.toFixed(2)}</span>
            </div>

            {product.freeShipping && (
              <p className="buy-box-shipping">🚚 FREE Delivery by Friday</p>
            )}

            <p className={`buy-box-stock ${product.inStock ? 'in-stock' : 'out-stock'}`}>
              {product.inStock ? 'In Stock' : 'Out of Stock'}
            </p>

            <div className="buy-box-qty">
              <label>Quantity:</label>
              <select value={quantity} onChange={e => setQuantity(Number(e.target.value))}>
                {[1,2,3,4,5,6,7,8,9,10].map(n => (
                  <option key={n} value={n}>{n}</option>
                ))}
              </select>
            </div>

            <button
              className={`buy-box-btn buy-box-btn--cart ${isInCart(product.id) ? 'in-cart' : ''}`}
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {isInCart(product.id) ? '✓ Added to Cart' : 'Add to Cart'}
            </button>

            <button
              className="buy-box-btn buy-box-btn--buy"
              onClick={handleBuyNow}
              disabled={!product.inStock}
            >
              Buy Now
            </button>

            <div className="buy-box-perks">
              <div className="perk">🔒 Secure transaction</div>
              <div className="perk">🔄 Free 30-day returns</div>
              <div className="perk">🎁 Gift options available</div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="product-detail__tabs">
          <div className="tabs-nav">
            {['description', 'features', 'reviews'].map(tab => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
                {tab === 'reviews' && ` (${productReviews.length})`}
              </button>
            ))}
          </div>

          <div className="tab-content">
            {activeTab === 'description' && (
              <div className="tab-description">
                <p>{product.description}</p>
              </div>
            )}

            {activeTab === 'features' && (
              <div className="tab-features">
                <ul>
                  {product.features.map((f, i) => (
                    <li key={i}>
                      <span className="feature-check">✓</span> {f}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="tab-reviews">
                <div className="reviews-summary">
                  <div className="reviews-avg">
                    <span className="avg-score">{product.rating}</span>
                    <StarRating rating={product.rating} size="lg" />
                    <span className="avg-label">out of 5</span>
                  </div>
                  <p className="reviews-total">{product.reviewCount.toLocaleString()} customer reviews</p>
                </div>

                {productReviews.length > 0 ? (
                  <div className="reviews-list">
                    {productReviews.map(review => (
                      <div key={review.id} className="review-card">
                        <div className="review-header">
                          <span className="reviewer-name">{review.user}</span>
                          <StarRating rating={review.rating} size="sm" />
                        </div>
                        <h4 className="review-title">{review.title}</h4>
                        <p className="review-date">{review.date}</p>
                        <p className="review-comment">{review.comment}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="no-reviews">No reviews yet. Be the first to review!</p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related products */}
        {relatedProducts.length > 0 && (
          <section className="related-products">
            <h2 className="section-title">Customers Also Viewed</h2>
            <div className="products-grid">
              {relatedProducts.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>

      {/* Toast */}
      {toast && (
        <div className={`toast ${toast.type}`}>
          {toast.type === 'success' ? '✓' : '✕'} {toast.msg}
        </div>
      )}
    </div>
  );
};

export default ProductDetail;
