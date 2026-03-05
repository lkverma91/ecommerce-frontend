import { Link } from 'react-router-dom';
import { categories } from '../../data/products';
import './CategorySection.css';

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="container">
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-grid">
          {categories.map(cat => (
            <Link
              key={cat.id}
              to={`/products?category=${cat.id}`}
              className="category-card"
            >
              <div className="category-card__img-wrap">
                <img src={cat.image} alt={cat.name} loading="lazy" />
              </div>
              <div className="category-card__info">
                <span className="category-card__icon">{cat.icon}</span>
                <span className="category-card__name">{cat.name}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
