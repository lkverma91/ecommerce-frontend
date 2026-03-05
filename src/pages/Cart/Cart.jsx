import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import CartItem from '../../components/CartItem/CartItem';
import './Cart.css';

const Cart = () => {
  const { cartItems, cartTotal, cartCount, clearCart } = useCart();
  const navigate = useNavigate();

  const shipping = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const orderTotal = cartTotal + shipping + tax;

  if (cartItems.length === 0) {
    return (
      <div className="cart-page page-wrapper">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart__icon">🛒</div>
            <h2>Your Shopping Cart is empty</h2>
            <p>You have no items in your shopping cart.<br />Click below to continue shopping.</p>
            <Link to="/products" className="btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page page-wrapper">
      <div className="container">
        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items-section">
            <div className="cart-header">
              <h1>Shopping Cart</h1>
              <button className="clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </div>

            <div className="cart-subheader">
              <span />
              <span className="header-price">Price</span>
            </div>

            <div className="cart-items-list">
              {cartItems.map(item => (
                <CartItem key={item.id} item={item} />
              ))}
            </div>

            <div className="cart-subtotal">
              Subtotal ({cartCount} item{cartCount !== 1 ? 's' : ''}):
              <strong> ${cartTotal.toFixed(2)}</strong>
            </div>
          </div>

          {/* Order summary */}
          <div className="cart-summary">
            <div className="cart-summary__card">
              {cartTotal >= 50 ? (
                <p className="free-shipping-msg">✓ Your order qualifies for <strong>FREE Shipping</strong></p>
              ) : (
                <p className="free-shipping-msg warn">
                  Add <strong>${(50 - cartTotal).toFixed(2)}</strong> more for FREE shipping
                </p>
              )}

              <div className="summary-rows">
                <div className="summary-row">
                  <span>Subtotal ({cartCount} items):</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>Shipping:</span>
                  <span className={shipping === 0 ? 'free-label' : ''}>
                    {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                <div className="summary-row">
                  <span>Estimated Tax (8%):</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="summary-row summary-total">
                  <span>Order Total:</span>
                  <span>${orderTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                className="checkout-btn"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>

              <div className="payment-icons">
                <span title="Visa">💳</span>
                <span title="PayPal">🅿️</span>
                <span title="Secure">🔒</span>
              </div>
            </div>

            <div className="cart-summary__continue">
              <Link to="/products" className="btn-secondary" style={{ width: '100%', justifyContent: 'center' }}>
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
