import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './CartItem.css';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();

  return (
    <div className="cart-item">
      <Link to={`/product/${item.id}`} className="cart-item__image-link">
        <img src={item.image} alt={item.name} className="cart-item__image" />
      </Link>

      <div className="cart-item__details">
        <Link to={`/product/${item.id}`} className="cart-item__name">
          {item.name}
        </Link>
        <p className="cart-item__category">{item.category}</p>

        {item.inStock ? (
          <p className="cart-item__stock in-stock">In Stock</p>
        ) : (
          <p className="cart-item__stock out-stock">Out of Stock</p>
        )}

        {item.freeShipping && (
          <p className="cart-item__shipping">🚚 FREE Delivery</p>
        )}

        <div className="cart-item__actions">
          <div className="qty-control">
            <button
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              aria-label="Decrease quantity"
            >
              −
            </button>
            <span className="qty-value">{item.quantity}</span>
            <button
              className="qty-btn"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              aria-label="Increase quantity"
            >
              +
            </button>
          </div>
          <span className="divider">|</span>
          <button className="action-link" onClick={() => removeFromCart(item.id)}>Delete</button>
          <span className="divider">|</span>
          <button className="action-link">Save for later</button>
        </div>
      </div>

      <div className="cart-item__price">
        <span className="cart-item__total">${(item.price * item.quantity).toFixed(2)}</span>
        {item.quantity > 1 && (
          <span className="cart-item__unit">${item.price.toFixed(2)} each</span>
        )}
      </div>
    </div>
  );
};

export default CartItem;
