import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__back-to-top">
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          Back to top
        </button>
      </div>

      <div className="footer__main">
        <div className="container footer__grid">
          <div className="footer__col">
            <h3>Get to Know Us</h3>
            <ul>
              <li><Link to="/">About ShopNow</Link></li>
              <li><Link to="/">Careers</Link></li>
              <li><Link to="/">Press Releases</Link></li>
              <li><Link to="/">ShopNow Cares</Link></li>
              <li><Link to="/">Gift Cards</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3>Shop by Category</h3>
            <ul>
              {categories.slice(0, 6).map(cat => (
                <li key={cat.id}>
                  <Link to={`/products?category=${cat.id}`}>{cat.name}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer__col">
            <h3>Make Money with Us</h3>
            <ul>
              <li><Link to="/">Sell on ShopNow</Link></li>
              <li><Link to="/">Sell under Private Brands</Link></li>
              <li><Link to="/">ShopNow Associates</Link></li>
              <li><Link to="/">Advertise Your Products</Link></li>
              <li><Link to="/">Become an Affiliate</Link></li>
            </ul>
          </div>
          <div className="footer__col">
            <h3>Let Us Help You</h3>
            <ul>
              <li><Link to="/">ShopNow and COVID-19</Link></li>
              <li><Link to="/">Your Account</Link></li>
              <li><Link to="/">Your Orders</Link></li>
              <li><Link to="/">Shipping Rates & Policies</Link></li>
              <li><Link to="/">Returns & Replacements</Link></li>
              <li><Link to="/">Help</Link></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <Link to="/" className="footer__logo">
            <span>ShopNow</span><span className="footer__logo-dot">.com</span>
          </Link>
          <div className="footer__bottom-links">
            <Link to="/">Conditions of Use</Link>
            <Link to="/">Privacy Notice</Link>
            <Link to="/">Interest-Based Ads</Link>
          </div>
          <p className="footer__copy">© 2025 ShopNow.com, Inc. or its affiliates. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
