import './StarRating.css';

const StarRating = ({ rating, reviewCount, size = 'sm' }) => {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`star-rating star-rating--${size}`}>
      <div className="stars">
        {stars.map(star => {
          const fill = Math.min(1, Math.max(0, rating - (star - 1)));
          return (
            <span key={star} className="star-wrapper">
              <span className="star star-empty">★</span>
              <span className="star star-filled" style={{ width: `${fill * 100}%` }}>★</span>
            </span>
          );
        })}
      </div>
      {reviewCount !== undefined && (
        <span className="review-count">({reviewCount.toLocaleString()})</span>
      )}
    </div>
  );
};

export default StarRating;
