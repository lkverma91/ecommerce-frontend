import { Link } from 'react-router-dom';
import { useWishlist } from '../../context/WishlistContext';
import { useCart } from '../../context/CartContext';
import StarRating from '../../components/StarRating/StarRating';
import './Wishlist.css';

const Wishlist = () => {
  const { wishlist, removeFromWishlist } = useWishlist();
  const { addToCart, isInCart } = useCart();

  if (wishlist.length === 0) {
    return (
      <div className="wishlist-page page-wrapper">
        <div className="container">
          <div className="empty-wishlist">
            <div className="empty-wishlist__icon">🤍</div>
            <h2>Your Wishlist is empty</h2>
            <p>Save items you love to your wishlist and find them here later.</p>
            <Link to="/products" className="btn-primary">Discover Products</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="wishlist-page page-wrapper">
      <div className="container">
        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <span className="wishlist-count">{wishlist.length} item{wishlist.length !== 1 ? 's' : ''}</span>
        </div>

        <div className="wishlist-grid">
          {wishlist.map(product => {
            const discount = product.originalPrice > product.price
              ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
              : 0;
            const inCart = isInCart(product.id);

            return (
              <div key={product.id} className="wishlist-item fade-in">
                <button
                  className="wishlist-item__remove"
                  onClick={() => removeFromWishlist(product.id)}
                  title="Remove from wishlist"
                >
                  ✕
                </button>

                <Link to={`/product/${product.id}`} className="wishlist-item__image-link">
                  <img src={product.image} alt={product.name} />
                  {discount > 0 && (
                    <span className="wishlist-item__discount">-{discount}%</span>
                  )}
                </Link>

                <div className="wishlist-item__info">
                  <Link to={`/product/${product.id}`} className="wishlist-item__name">
                    {product.name}
                  </Link>

                  <StarRating rating={product.rating} reviewCount={product.reviewCount} />

                  <div className="wishlist-item__price">
                    <span className="price-new">${product.price.toFixed(2)}</span>
                    {product.originalPrice > product.price && (
                      <span className="price-old">${product.originalPrice.toFixed(2)}</span>
                    )}
                  </div>

                  {product.inStock ? (
                    <p className="stock-in">In Stock</p>
                  ) : (
                    <p className="stock-out">Out of Stock</p>
                  )}

                  <button
                    className={`wishlist-item__add-btn ${inCart ? 'in-cart' : ''}`}
                    onClick={() => addToCart(product, 1)}
                    disabled={!product.inStock}
                  >
                    {inCart ? '✓ In Cart' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Wishlist;
