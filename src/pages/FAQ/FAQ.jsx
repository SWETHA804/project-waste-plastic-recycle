import React, { useState } from "react";
import "./FAQ.css";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";

const faqData = [
  {
    q: "Why Do You Use Recycled Plastic To Make Shoes?",
    a: "We are committed to reducing our environmental footprint and combating plastic waste. By using recycled plastic, we contribute to a circular economy and help prevent plastic pollution in our environment."
  },
  {
    q: "Where Do You Source The Recycled Plastic For Your Shoes?",
    a: "We partner with certified recycling units that collect, clean, and process post-consumer plastic responsibly."
  },
  {
    q: "How is Plastic Waste Transformed into Shoes?",
    a: "Plastic is shredded, melted, and spun into durable yarn which is then used to make the shoe fabric."
  },
  {
    q: "Are Shoes Made From Recycled Plastic As Durable As Traditional Shoes?",
    a: "Yes, recycled plastic yarn is strong, flexible, and long–lasting."
  },
  {
    q: "What Is The Environment Impact Of Using Recycled Plastic In Your Shoes?",
    a: "It reduces landfill waste, decreases carbon emissions, and supports sustainable fashion."
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (i) => {
    setOpenIndex(prev => (prev === i ? -1 : i));
  };

  return (
    <div className="faq-wrapper">

      {/* LEFT IMAGE SIDE */}
      <div className="faq-left">
        <h1 className="faq-title">FAQ’S</h1>
        <img src="./faq.png" className="faq-image" />
      </div>

      {/* RIGHT ACCORDION SIDE */}
      <div className="faq-right">
        {faqData.map((item, i) => (
          <div key={i} className="faq-item">
            <div className="faq-question" onClick={() => toggle(i)}>
              <h3>{item.q}</h3>

              {openIndex === i ? (
                <FaChevronUp className="faq-icon" />
              ) : (
                <FaChevronDown className="faq-icon" />
              )}
            </div>

            {openIndex === i && (
              <p className="faq-answer">{item.a}</p>
            )}

            <hr className="faq-line" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
