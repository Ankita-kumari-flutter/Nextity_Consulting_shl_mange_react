import React, { useState } from 'react';
import './FAQ.css';

const faqData = [
  {
    category: "General",
    questions: [
      {
        question: "What is Amity University Online?",
        answer: "Amity University Online is India's first UGC-approved online university offering globally recognized online undergraduate, postgraduate, and certificate programs. Designed for working professionals and students, the platform provides the flexibility to balance education and careers without compromising existing commitments."
      },
      {
        question: "Is Amity University Online Accredited?",
        answer: "Yes, Amity University Online is fully accredited by UGC and recognized by various professional bodies."
      }
    ]
  },
  {
    category: "Academics",
    questions: [
      {
        question: "What sets Amity University Online apart?",
        answer: "Industry-aligned curriculum, expert faculty, flexible learning schedules, and global recognition set us apart."
      },
      {
        question: "What support services are available for students?",
        answer: "We provide 24/7 student support, career counseling, placement assistance, and dedicated academic advisors."
      }
    ]
  },
  {
    category: "Admission",
    questions: [
      {
        question: "How does online learning at Amity University Online work?",
        answer: "Our online learning platform offers interactive live sessions, recorded lectures, digital resources, and virtual labs."
      },
      {
        question: "Can credits from other institutions be transferred?",
        answer: "Yes, credit transfer is available subject to evaluation and approval by the academic committee."
      },
      {
        question: "How are exams conducted?",
        answer: "Exams are conducted online with proctoring to ensure academic integrity and fairness."
      }
    ]
  }
];

const FAQ = () => {
  const [activeCategory, setActiveCategory] = useState("General");
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (index) => {
    setActiveQuestion(activeQuestion === index ? null : index);
  };

  const currentQuestions = faqData.find(cat => cat.category === activeCategory)?.questions || [];

  return (
    <div className="faq-section">
      <h2>Frequently Asked Questions</h2>

      <div className="faq-categories">
        {faqData.map((cat) => (
          <button
            key={cat.category}
            className={`category-btn ${activeCategory === cat.category ? 'active' : ''}`}
            onClick={() => {
              setActiveCategory(cat.category);
              setActiveQuestion(null);
            }}
          >
            {cat.category}
          </button>
        ))}
      </div>

      <div className="faq-list">
        {currentQuestions.map((item, index) => (
          <div key={index} className="faq-item">
            <button
              className={`faq-question ${activeQuestion === index ? 'active' : ''}`}
              onClick={() => toggleQuestion(index)}
            >
              <span>{item.question}</span>
              <span className="faq-icon">{activeQuestion === index ? '−' : '+'}</span>
            </button>
            {activeQuestion === index && (
              <div className="faq-answer">
                {item.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
