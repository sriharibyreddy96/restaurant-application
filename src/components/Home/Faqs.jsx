import React, { useState } from 'react';
import './FAQs.css';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';

const faqData = [
  {
    question: 'What are your opening hours?',
    answer: 'We are open from 10 AM to 11 PM, Monday through Sunday.',
  },
  {
    question: 'Do you offer home delivery?',
    answer: 'Yes, we offer home delivery through Swiggy and Zomato.',
  },
  {
    question: 'Are there vegetarian options available?',
    answer: 'Yes, we have a variety of vegetarian and vegan dishes on our menu.',
  },
  {
    question: 'Can I make a reservation?',
    answer: 'Yes, you can reserve a table through our website or by calling us.',
  },
  {
    question: 'Do you cater for events?',
    answer: 'Absolutely! We provide catering services for all occasions.',
  },
];

const FAQs = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-section">
      <h2 className="faq-title">FAQs</h2>
      <div className="faq-container">
        {faqData.map((faq, index) => (
          <div key={index} className="faq-item">
            <div
              className="faq-question"
              onClick={() => toggleFAQ(index)}
            >
              <span>{faq.question}</span>
              {openIndex === index ? <FaChevronUp /> : <FaChevronDown />}
            </div>
            <div
              className={`faq-answer ${
                openIndex === index ? 'open' : ''
              }`}
            >
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQs;
