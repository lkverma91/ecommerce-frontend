import { Link } from 'react-router-dom';
import './OrderConfirmation.css';

const OrderConfirmation = () => {
  const orderId = `ORD-${Math.random().toString(36).substr(2, 9).toUpperCase()}`;
  const estimatedDate = new Date();
  estimatedDate.setDate(estimatedDate.getDate() + 3);
  const dateStr = estimatedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="order-confirmation page-wrapper">
      <div className="container">
        <div className="confirmation-card fade-in">
          <div className="confirmation-icon">✅</div>
          <h1 className="confirmation-title">Order Placed Successfully!</h1>
          <p className="confirmation-sub">
            Thank you for your purchase. Your order has been confirmed.
          </p>

          <div className="order-details">
            <div className="order-detail-row">
              <span className="order-detail-label">Order Number</span>
              <span className="order-detail-value order-id">{orderId}</span>
            </div>
            <div className="order-detail-row">
              <span className="order-detail-label">Estimated Delivery</span>
              <span className="order-detail-value">{dateStr}</span>
            </div>
            <div className="order-detail-row">
              <span className="order-detail-label">Payment Status</span>
              <span className="order-detail-value status-paid">Confirmed ✓</span>
            </div>
            <div className="order-detail-row">
              <span className="order-detail-label">Shipping Status</span>
              <span className="order-detail-value status-processing">Processing</span>
            </div>
          </div>

          {/* Tracking timeline */}
          <div className="tracking-timeline">
            <h3>Order Tracking</h3>
            <div className="timeline">
              <div className="timeline-item done">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <strong>Order Confirmed</strong>
                  <span>Just now</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <strong>Processing</strong>
                  <span>1-2 business days</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <strong>Shipped</strong>
                  <span>2-3 business days</span>
                </div>
              </div>
              <div className="timeline-item">
                <div className="timeline-dot" />
                <div className="timeline-content">
                  <strong>Delivered</strong>
                  <span>{dateStr}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="confirmation-actions">
            <Link to="/" className="btn-primary">Continue Shopping</Link>
            <Link to="/products" className="btn-secondary">Browse Products</Link>
          </div>

          <p className="confirmation-note">
            A confirmation email has been sent to your email address.
            You can track your order using the order number above.
          </p>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;
