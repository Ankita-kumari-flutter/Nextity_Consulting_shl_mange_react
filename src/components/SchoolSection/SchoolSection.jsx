import React, { useState } from 'react';
import './SchoolSection.css';

const schools = [
  {
    title: "School of Business and Management",
    description: "STRATEGIZING MBA's Management gives the BBA, MBA and PhD programs in various management disciplines.",
    image: "business"
  },
  {
    title: "School of Engineering",
    description: "Cutting-edge programs in Computer Science, Electronics, Mechanical, and Civil Engineering.",
    image: "engineering"
  },
  {
    title: "School of Liberal Arts",
    description: "Comprehensive programs in humanities, social sciences, and creative arts.",
    image: "arts"
  },
  {
    title: "School of Science",
    description: "Advanced research and education in Physics, Chemistry, Biology, and Mathematics.",
    image: "science"
  }
];

const SchoolSection = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % schools.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + schools.length) % schools.length);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className="school-section">
      <div className="school-carousel">
        <div className="carousel-content">
          <div className="school-info">
            <div className="school-header">
              <h2>{schools[currentIndex].title}</h2>
            </div>
            <p className="school-description">{schools[currentIndex].description}</p>
            <button className="btn btn-primary">EXPLORE</button>
          </div>

          <div className="school-visual">
            <div className={`school-image ${schools[currentIndex].image}`}></div>
          </div>
        </div>

        <div className="carousel-controls">
          <button className="carousel-arrow" onClick={prevSlide}>‹</button>
          <div className="carousel-dots">
            {schools.map((_, index) => (
              <button
                key={index}
                className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToSlide(index)}
              />
            ))}
          </div>
          <button className="carousel-arrow" onClick={nextSlide}>›</button>
        </div>
      </div>
    </section>
  );
};

export default SchoolSection;
