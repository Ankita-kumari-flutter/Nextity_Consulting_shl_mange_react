import React from 'react';
import './MonthlyHighlights.css';

const highlights = [
  "Call for Research Associate Position in ICSSR Funded Project",
  "Call for Research Assistant Position in ICSSR Funded Project",
  "Call for Research Assistant Position in ICSSR Funded Project",
  "Call for Research Assistant Position in ICSSR Funded Project"
];

const MonthlyHighlights = () => {
  return (
    <div className="monthly-highlights">
      <h2 className="section-title">Monthly Highlights</h2>
      <div className="highlights-list">
        {highlights.map((highlight, index) => (
          <div key={index} className="highlight-item">
            <span className="highlight-icon">➤</span>
            <span className="highlight-text">{highlight}</span>
          </div>
        ))}
      </div>
      <button className="btn-view-all">View All</button>
    </div>
  );
};

export default MonthlyHighlights;
