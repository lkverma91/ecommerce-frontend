import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import StarRating from '../StarRating/StarRating';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);

  const discount = product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="product-card__image-wrap">
        <img
          src={product.image}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {product.badge && (
          <span className={`product-card__badge badge ${
            product.badge === 'Best Seller' ? 'badge-green' :
            product.badge === 'New' ? 'badge-orange' :
            'badge-red'
          }`}>
            {product.badge}
          </span>
        )}
        {discount > 0 && (
          <span className="product-card__discount">-{discount}%</span>
        )}
        <button
          className={`wishlist-btn ${inWishlist ? 'wishlist-btn--active' : ''}`}
          onClick={handleWishlist}
          aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
          title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {inWishlist ? '❤️' : '🤍'}
        </button>
      </div>

      <div className="product-card__body">
        <h3 className="product-card__name">{product.name}</h3>
        <StarRating rating={product.rating} reviewCount={product.reviewCount} />

        <div className="product-card__pricing">
          <span className="price-new">${product.price.toFixed(2)}</span>
          {product.originalPrice > product.price && (
            <span className="price-old">${product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {product.freeShipping && (
          <p className="product-card__shipping">
            <span className="shipping-icon">🚚</span> FREE Delivery
          </p>
        )}

        <button
          className={`product-card__add-btn ${inCart ? 'in-cart' : ''}`}
          onClick={handleAddToCart}
        >
          {inCart ? '✓ In Cart' : 'Add to Cart'}
        </button>
      </div>
    </Link>
  );
};

export default ProductCard;
