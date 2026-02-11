import React from 'react';
import './KeyAchievements.css';

const achievements = [
  {
    text: "There really isn't anything quite like it — Oxford Vice-Chancellor on AUO",
    link: "#"
  },
  {
    text: "Convocational Address by Oxford University Vice Chancellor here",
    link: "#"
  },
  {
    text: "AUO Welcomes 1,800 Students Back to Campus",
    link: "#"
  },
  {
    text: "AUO Teaching Philosophy: Now Accepting Applications",
    link: "#"
  },
  {
    text: "AUO Welcomes the Largest Cohort of MBA Students",
    link: "#"
  }
];

const KeyAchievements = () => {
  return (
    <div className="key-achievements">
      <div className="achievements-header">
        <h2>KEY ACHIEVEMENTS</h2>
      </div>
      
      <div className="achievements-image">
        <div className="students-image"></div>
      </div>

      <div className="achievements-list">
        {achievements.map((achievement, index) => (
          <div key={index} className="achievement-item">
            <p>{achievement.text}</p>
            <a href={achievement.link} className="read-more">READ MORE ➜</a>
          </div>
        ))}
      </div>

      <button className="btn btn-primary explore-btn">
        EXPLORE MORE STORIES
      </button>
    </div>
  );
};

export default KeyAchievements;
