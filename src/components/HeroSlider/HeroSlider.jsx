// import React, { useState, useEffect } from 'react';
// import './HeroSlider.css';
// import graduationImg from '../../assets/graduation-image.png';
// const slides = [
//   {
//     title: "Who We Are",
//     description: "Amity University is the nation leader in NAAC A++ the first ever India's only Independent magazine on higher education, for the third year consecutively and stands out as the nation's most revered educational brand in the higher education.",
//     image: graduationImg
//   },
//   {
//     title: "Our Mission",
//     description: "We are dedicated to nurturing innovation through high quality academic programs, cutting-edge research, and a transformative learning experience for students worldwide.",
//     image: graduationImg
//   },
//   {
//     title: "Global Excellence",
//     description: "Join thousands of successful graduates who have made their mark across industries and continents with world-class education and comprehensive support.",
//     image: graduationImg
//   }
// ];

// const HeroSlider = () => {
//   const [currentSlide, setCurrentSlide] = useState(0);

//   useEffect(() => {
//     const timer = setInterval(() => {
//       setCurrentSlide((prev) => (prev + 1) % slides.length);
//     }, 5000);

//     return () => clearInterval(timer);
//   }, []);

//   const goToSlide = (index) => {
//     setCurrentSlide(index);
//   };

//   const nextSlide = () => {
//     setCurrentSlide((prev) => (prev + 1) % slides.length);
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
//   };

//   return (
//     <section className="hero-slider">
//       <div className="slider-container">
//         <div className="slider-content">
//           <button className="slider-arrow slider-arrow-left" onClick={prevSlide}>
//             ‹
//           </button>

//           <div className="slide-text">
//             <h2>{slides[currentSlide].title}</h2>
//             <p>{slides[currentSlide].description}</p>
//           </div>

//            <img
//     src={slides[currentSlide].image}
//     alt="Graduation"
//     className="graduation-image"
//   />

//           <button className="slider-arrow slider-arrow-right" onClick={nextSlide}>
//             ›
//           </button>
//         </div>

//         <div className="slider-dots">
//           {slides.map((_, index) => (
//             <button
//               key={index}
//               className={`dot ${index === currentSlide ? 'active' : ''}`}
//               onClick={() => goToSlide(index)}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HeroSlider;



import React, { useState, useEffect } from "react";
import "./HeroSlider.css";
import graduationImg from "../../assets/graduation-image.png";

const slides = [
  {
    title: "Who We Are",
    description:
      "Amity University is the nation leader in NAAC A++ and stands out as the most trusted brand in higher education.",
    image: graduationImg,
  },
  {
    title: "Our Mission",
    description:
      "We nurture innovation through high-quality academics, research, and a transformative learning experience.",
    image: graduationImg,
  },
  {
    title: "Global Excellence",
    description:
      "Join thousands of successful graduates making an impact across industries and continents.",
    image: graduationImg,
  },
];

const HeroSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const nextSlide = () =>
    setCurrentSlide((prev) => (prev + 1) % slides.length);

  const prevSlide = () =>
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
   
    <section className="hero-slider">
      <div className="slider-container">
        <div className="slider-content">

          {/* LEFT ARROW (before text) */}
          <button className="slider-arrow left" onClick={prevSlide}>
            ‹
          </button>

          {/* TEXT */}
          <div className="slide-text">
            <h2>{slides[currentSlide].title}</h2>
            <p>{slides[currentSlide].description}</p>
          </div>

          {/* IMAGE */}
          <div className="slide-image">
            <img
              src={slides[currentSlide].image}
              alt="Graduation"
              className="hero-image"
            />

            {/* RIGHT ARROW (on image side) */}
            <button className="slider-arrow right" onClick={nextSlide}>
              ›
            </button>
          </div>
        </div>

        {/* DOTS */}
        <div className="slider-dots">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`dot ${index === currentSlide ? "active" : ""}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>
    </section>
    
  );
};

export default HeroSlider;
