import React, { useState } from "react";
import "./FaqAccordion.css";

const FaqAccordion = () => {
  const [openId, setOpenId] = useState(null)

  const faqs = [
    {
      id: 1,
      question: "What is React?",
      answer: "React is a JavaScript library for building user interfaces.",
    },
    {
      id: 2,
      question: "What is JSX?",
      answer: "JSX allows us to write HTML inside JavaScript.",
    },
    {
      id: 3,
      question: "What is useState?",
      answer: "useState is a React Hook used to manage state.",
    },
  ];

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id)
  }
  return (
    <div className="container">
      <h2>Frequently Asked Questions</h2>
      {
        faqs.map((faq) => (
          <div key={faq.id} className="faq-item">
            <h3 className="faq-question" onClick={() => handleToggle(faq.id)}>
              {openId === faq.id ? "▼" : "▶"}{faq.question}
            </h3>
            {openId === faq.id && (
              <p className="faq-answer">{faq.answer}</p>
            )}
          </div>
        ))
      }
    </div>
  );
};
export default FaqAccordion;
