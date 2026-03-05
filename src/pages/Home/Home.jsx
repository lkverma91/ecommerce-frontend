import { Link } from 'react-router-dom';
import Banner from '../../components/Banner/Banner';
import CategorySection from '../../components/CategorySection/CategorySection';
import ProductCard from '../../components/ProductCard/ProductCard';
import { products } from '../../data/products';
import './Home.css';

const Home = () => {
  const bestSellers = products.filter(p => p.badge === 'Best Seller').slice(0, 5);
  const newArrivals = products.filter(p => p.badge === 'New').slice(0, 5);
  const deals = products.filter(p => p.originalPrice > p.price).slice(0, 5);
  const electronics = products.filter(p => p.category === 'electronics').slice(0, 5);

  return (
    <main className="home-page">
      <Banner />

      <div className="container">
        <CategorySection />

        {/* Best Sellers */}
        <section className="home-section">
          <div className="section-header flex-between">
            <h2 className="section-title">Best Sellers</h2>
            <Link to="/products?badge=Best Seller" className="see-all">See all →</Link>
          </div>
          <div className="products-grid">
            {bestSellers.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Banner Ad strip */}
        <div className="promo-strip">
          <div className="promo-strip__item">
            <span className="promo-strip__icon">🚚</span>
            <div>
              <strong>Free Delivery</strong>
              <p>On orders over $50</p>
            </div>
          </div>
          <div className="promo-strip__item">
            <span className="promo-strip__icon">🔄</span>
            <div>
              <strong>Easy Returns</strong>
              <p>30-day return policy</p>
            </div>
          </div>
          <div className="promo-strip__item">
            <span className="promo-strip__icon">🔒</span>
            <div>
              <strong>Secure Payment</strong>
              <p>100% secure transactions</p>
            </div>
          </div>
          <div className="promo-strip__item">
            <span className="promo-strip__icon">🎧</span>
            <div>
              <strong>24/7 Support</strong>
              <p>Always here to help</p>
            </div>
          </div>
        </div>

        {/* Deals */}
        <section className="home-section">
          <div className="section-header flex-between">
            <h2 className="section-title">🔥 Today's Deals</h2>
            <Link to="/products?badge=Deal" className="see-all">See all →</Link>
          </div>
          <div className="products-grid">
            {deals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* New Arrivals */}
        <section className="home-section">
          <div className="section-header flex-between">
            <h2 className="section-title">New Arrivals</h2>
            <Link to="/products?badge=New" className="see-all">See all →</Link>
          </div>
          <div className="products-grid">
            {newArrivals.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Electronics */}
        <section className="home-section">
          <div className="section-header flex-between">
            <h2 className="section-title">💻 Top Electronics</h2>
            <Link to="/products?category=electronics" className="see-all">See all →</Link>
          </div>
          <div className="products-grid">
            {electronics.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        </section>

        {/* Email signup banner */}
        <div className="email-signup-banner">
          <div className="email-signup-banner__text">
            <h3>Stay Updated with the Best Deals</h3>
            <p>Subscribe to get exclusive offers, deals, and notifications.</p>
          </div>
          <form className="email-signup-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" className="email-input" />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
        </div>
      </div>
    </main>
  );
};

export default Home;
