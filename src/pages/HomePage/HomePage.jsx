import React from 'react';
import HeroSlider from '../../components/HeroSlider/HeroSlider';
import MonthlyHighlights from '../../components/MonthlyHighlights/MonthlyHighlights';
import KeyAchievements from '../../components/KeyAchievements/KeyAchievements';
import SchoolSection from '../../components/SchoolSection/SchoolSection';
import FAQ from '../../components/FAQ/FAQ';
import ApplyNow from '../../components/ApplyNow/ApplyNow';
import './HomePage.css';

const HomePage = () => {
  return (
    <div className="home-page">
      <HeroSlider />
      
      <section className="banner-section">
        <div className="container">
          <div className="banner-content">
            <div className="banner-left">
              <h1>2026 ACADEMIC YEAR</h1>
              <p>Admission open now</p>
              <button className="btn btn-secondary">READ MORE</button>
            </div>
            <div className="banner-right">
              <h2>MAKE YOUR<br/>DREAMS COME TRUE</h2>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <div className="content-grid">
          <div className="left-column">
            <MonthlyHighlights />
          </div>
          <div className="right-column">
            <KeyAchievements />
          </div>
        </div>
      </div>

      <SchoolSection />

      <div className="container">
        <div className="bottom-grid">
          <div className="faq-column">
            <FAQ />
          </div>
          <div className="apply-column">
            <ApplyNow />
          </div>
        </div>
      </div>

      <div className="show-more-section">
        <button className="btn-show-more">Show More ↓</button>
      </div>
    </div>
  );
};

export default HomePage;
