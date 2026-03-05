import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { bannerSlides } from '../../data/products';
import './Banner.css';

const Banner = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % bannerSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = bannerSlides[current];

  return (
    <div className="banner">
      <div
        className="banner__slide"
        style={{ background: slide.bg }}
      >
        <div className="banner__content container">
          <div className="banner__text fade-in" key={current}>
            <h1 className="banner__title">{slide.title}</h1>
            <p className="banner__subtitle">{slide.subtitle}</p>
            <Link to={slide.link} className="banner__cta btn-primary">
              {slide.cta} →
            </Link>
          </div>
          <div className="banner__image-wrap">
            <img src={slide.image} alt={slide.title} className="banner__image" />
          </div>
        </div>

        {/* Dots */}
        <div className="banner__dots">
          {bannerSlides.map((_, i) => (
            <button
              key={i}
              className={`banner__dot ${i === current ? 'active' : ''}`}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        {/* Arrows */}
        <button
          className="banner__arrow banner__arrow--prev"
          onClick={() => setCurrent(prev => (prev - 1 + bannerSlides.length) % bannerSlides.length)}
          aria-label="Previous slide"
        >
          ‹
        </button>
        <button
          className="banner__arrow banner__arrow--next"
          onClick={() => setCurrent(prev => (prev + 1) % bannerSlides.length)}
          aria-label="Next slide"
        >
          ›
        </button>
      </div>
    </div>
  );
};

export default Banner;
