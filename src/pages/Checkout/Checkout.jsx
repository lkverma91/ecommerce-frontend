import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import './Checkout.css';

const STEPS = ['Shipping', 'Payment', 'Review'];

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [shipping, setShipping] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', state: '', zip: '', country: 'US',
  });
  const [payment, setPayment] = useState({
    cardNumber: '', cardName: '', expiry: '', cvv: '', method: 'card',
  });
  const [errors, setErrors] = useState({});

  const shippingCost = cartTotal >= 50 ? 0 : 5.99;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shippingCost + tax;

  const validateShipping = () => {
    const e = {};
    if (!shipping.firstName) e.firstName = 'Required';
    if (!shipping.lastName) e.lastName = 'Required';
    if (!shipping.email || !/\S+@\S+\.\S+/.test(shipping.email)) e.email = 'Valid email required';
    if (!shipping.address) e.address = 'Required';
    if (!shipping.city) e.city = 'Required';
    if (!shipping.zip) e.zip = 'Required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validatePayment = () => {
    if (payment.method === 'cod') return true;
    const e = {};
    if (!payment.cardNumber || payment.cardNumber.replace(/\s/g, '').length < 16)
      e.cardNumber = 'Valid 16-digit card number required';
    if (!payment.cardName) e.cardName = 'Required';
    if (!payment.expiry || !/^\d{2}\/\d{2}$/.test(payment.expiry)) e.expiry = 'Use MM/YY format';
    if (!payment.cvv || payment.cvv.length < 3) e.cvv = '3-4 digits required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (step === 0 && !validateShipping()) return;
    if (step === 1 && !validatePayment()) return;
    setErrors({});
    setStep(prev => prev + 1);
  };

  const handlePlaceOrder = () => {
    clearCart();
    navigate('/order-confirmation');
  };

  const formatCard = (val) => {
    return val.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
  };

  if (cartItems.length === 0 && step < 2) {
    return (
      <div className="checkout-page page-wrapper container">
        <div className="empty-checkout">
          <h2>Your cart is empty</h2>
          <Link to="/products" className="btn-primary">Shop Now</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page page-wrapper">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={s} className={`step ${i <= step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <div className="step-circle">
                {i < step ? '✓' : i + 1}
              </div>
              <span className="step-label">{s}</span>
              {i < STEPS.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </div>

        <div className="checkout-layout">
          <div className="checkout-form-section">

            {/* Step 0: Shipping */}
            {step === 0 && (
              <div className="form-section fade-in">
                <h2 className="form-section-title">Shipping Address</h2>
                <div className="form-grid">
                  <div className="form-group">
                    <label>First Name *</label>
                    <input
                      type="text"
                      value={shipping.firstName}
                      onChange={e => setShipping({...shipping, firstName: e.target.value})}
                      className={errors.firstName ? 'error' : ''}
                      placeholder="John"
                    />
                    {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
                  </div>
                  <div className="form-group">
                    <label>Last Name *</label>
                    <input
                      type="text"
                      value={shipping.lastName}
                      onChange={e => setShipping({...shipping, lastName: e.target.value})}
                      className={errors.lastName ? 'error' : ''}
                      placeholder="Doe"
                    />
                    {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
                  </div>
                  <div className="form-group form-group--full">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      value={shipping.email}
                      onChange={e => setShipping({...shipping, email: e.target.value})}
                      className={errors.email ? 'error' : ''}
                      placeholder="john@example.com"
                    />
                    {errors.email && <span className="error-msg">{errors.email}</span>}
                  </div>
                  <div className="form-group form-group--full">
                    <label>Phone</label>
                    <input
                      type="tel"
                      value={shipping.phone}
                      onChange={e => setShipping({...shipping, phone: e.target.value})}
                      placeholder="+1 (555) 000-0000"
                    />
                  </div>
                  <div className="form-group form-group--full">
                    <label>Street Address *</label>
                    <input
                      type="text"
                      value={shipping.address}
                      onChange={e => setShipping({...shipping, address: e.target.value})}
                      className={errors.address ? 'error' : ''}
                      placeholder="123 Main Street, Apt 4B"
                    />
                    {errors.address && <span className="error-msg">{errors.address}</span>}
                  </div>
                  <div className="form-group">
                    <label>City *</label>
                    <input
                      type="text"
                      value={shipping.city}
                      onChange={e => setShipping({...shipping, city: e.target.value})}
                      className={errors.city ? 'error' : ''}
                      placeholder="New York"
                    />
                    {errors.city && <span className="error-msg">{errors.city}</span>}
                  </div>
                  <div className="form-group">
                    <label>State</label>
                    <input
                      type="text"
                      value={shipping.state}
                      onChange={e => setShipping({...shipping, state: e.target.value})}
                      placeholder="NY"
                    />
                  </div>
                  <div className="form-group">
                    <label>ZIP Code *</label>
                    <input
                      type="text"
                      value={shipping.zip}
                      onChange={e => setShipping({...shipping, zip: e.target.value})}
                      className={errors.zip ? 'error' : ''}
                      placeholder="10001"
                    />
                    {errors.zip && <span className="error-msg">{errors.zip}</span>}
                  </div>
                  <div className="form-group">
                    <label>Country</label>
                    <select value={shipping.country} onChange={e => setShipping({...shipping, country: e.target.value})}>
                      <option value="US">United States</option>
                      <option value="CA">Canada</option>
                      <option value="GB">United Kingdom</option>
                      <option value="AU">Australia</option>
                      <option value="IN">India</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 1: Payment */}
            {step === 1 && (
              <div className="form-section fade-in">
                <h2 className="form-section-title">Payment Method</h2>

                <div className="payment-methods">
                  {[
                    { value: 'card', label: '💳 Credit / Debit Card' },
                    { value: 'paypal', label: '🅿️ PayPal' },
                    { value: 'cod', label: '💵 Cash on Delivery' },
                  ].map(m => (
                    <label key={m.value} className={`payment-method-option ${payment.method === m.value ? 'selected' : ''}`}>
                      <input
                        type="radio"
                        name="method"
                        value={m.value}
                        checked={payment.method === m.value}
                        onChange={e => setPayment({...payment, method: e.target.value})}
                      />
                      {m.label}
                    </label>
                  ))}
                </div>

                {payment.method === 'card' && (
                  <div className="form-grid">
                    <div className="form-group form-group--full">
                      <label>Card Number *</label>
                      <input
                        type="text"
                        value={payment.cardNumber}
                        onChange={e => setPayment({...payment, cardNumber: formatCard(e.target.value)})}
                        className={errors.cardNumber ? 'error' : ''}
                        placeholder="1234 5678 9012 3456"
                        maxLength={19}
                      />
                      {errors.cardNumber && <span className="error-msg">{errors.cardNumber}</span>}
                    </div>
                    <div className="form-group form-group--full">
                      <label>Name on Card *</label>
                      <input
                        type="text"
                        value={payment.cardName}
                        onChange={e => setPayment({...payment, cardName: e.target.value})}
                        className={errors.cardName ? 'error' : ''}
                        placeholder="John Doe"
                      />
                      {errors.cardName && <span className="error-msg">{errors.cardName}</span>}
                    </div>
                    <div className="form-group">
                      <label>Expiry Date *</label>
                      <input
                        type="text"
                        value={payment.expiry}
                        onChange={e => {
                          let v = e.target.value.replace(/\D/g, '').slice(0, 4);
                          if (v.length >= 3) v = v.slice(0,2) + '/' + v.slice(2);
                          setPayment({...payment, expiry: v});
                        }}
                        className={errors.expiry ? 'error' : ''}
                        placeholder="MM/YY"
                        maxLength={5}
                      />
                      {errors.expiry && <span className="error-msg">{errors.expiry}</span>}
                    </div>
                    <div className="form-group">
                      <label>CVV *</label>
                      <input
                        type="text"
                        value={payment.cvv}
                        onChange={e => setPayment({...payment, cvv: e.target.value.replace(/\D/g, '').slice(0,4)})}
                        className={errors.cvv ? 'error' : ''}
                        placeholder="123"
                        maxLength={4}
                      />
                      {errors.cvv && <span className="error-msg">{errors.cvv}</span>}
                    </div>
                  </div>
                )}

                {payment.method === 'paypal' && (
                  <div className="paypal-info">
                    <p>You will be redirected to PayPal to complete your payment securely.</p>
                  </div>
                )}

                {payment.method === 'cod' && (
                  <div className="cod-info">
                    <p>Pay with cash when your order is delivered. No extra charges.</p>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Review */}
            {step === 2 && (
              <div className="form-section fade-in">
                <h2 className="form-section-title">Review Your Order</h2>

                <div className="review-shipping">
                  <h3>Shipping to:</h3>
                  <p>{shipping.firstName} {shipping.lastName}</p>
                  <p>{shipping.address}</p>
                  <p>{shipping.city}{shipping.state ? `, ${shipping.state}` : ''} {shipping.zip}</p>
                  <p>{shipping.country} • {shipping.email}</p>
                </div>

                <div className="review-items">
                  <h3>Order Items ({cartItems.length}):</h3>
                  {cartItems.map(item => (
                    <div key={item.id} className="review-item">
                      <img src={item.image} alt={item.name} />
                      <div>
                        <p className="review-item-name">{item.name}</p>
                        <p className="review-item-qty">Qty: {item.quantity} × ${item.price.toFixed(2)}</p>
                      </div>
                      <span className="review-item-total">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="form-nav">
              {step > 0 && (
                <button className="btn-secondary" onClick={() => setStep(prev => prev - 1)}>
                  ← Back
                </button>
              )}
              {step < 2 ? (
                <button className="btn-primary" onClick={handleNext}>
                  Continue →
                </button>
              ) : (
                <button className="place-order-btn" onClick={handlePlaceOrder}>
                  Place Order — ${total.toFixed(2)}
                </button>
              )}
            </div>
          </div>

          {/* Order summary sidebar */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <div className="summary-items">
              {cartItems.map(item => (
                <div key={item.id} className="summary-item">
                  <span className="summary-item-name">{item.name} × {item.quantity}</span>
                  <span>${(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="summary-divider" />
            <div className="summary-row">
              <span>Subtotal:</span><span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping:</span>
              <span className={shippingCost === 0 ? 'free-label' : ''}>
                {shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)}`}
              </span>
            </div>
            <div className="summary-row">
              <span>Tax (8%):</span><span>${tax.toFixed(2)}</span>
            </div>
            <div className="summary-divider" />
            <div className="summary-total-row">
              <span>Order Total:</span><span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
