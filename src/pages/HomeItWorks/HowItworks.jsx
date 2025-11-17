import React from "react";
import "./HowItworks.css";

const HowItworks = () => {
  return (
    <div className="how-it-works-container">
      <h1 className="how-main-heading">How It Works</h1>

      {[
        {
          step: "Step 1",
          text: "We collect e-waste and batteries from individuals, businesses, and partners through safe and regulated channels.",
          img: "./HT-1.png",
          reverse: false,
        },
        {
          step: "Step 2",
          text: "Devices are carefully dismantled by experts to separate recyclable materials from hazardous components.",
          img: "./HT-2.png",
          reverse: true,
        },
        {
          step: "Step 3",
          text: "Using eco-conscious technology, we extract metals, plastics, and rare elements for reuse.",
          img: "./HT-3.png",
          reverse: false,
        },
        {
          step: "Step 4",
          text: "Recovered materials are refined and repurposed into usable industrial-grade components.",
          img: "./HT-4.png",
          reverse: true,
        },
      ].map((item, index, arr) => (
        <React.Fragment key={index}>
          <div className={`how-it-work-card ${item.reverse ? "reverse" : ""}`}>
            <div className="how-text-block">
              <div className="step-box">{item.step}</div>
              <p>{item.text}</p>
            </div>

            <div className="how-img-block">
              <img src={item.img} alt={item.step} />
            </div>
          </div>

          {/* Add dotted line between cards (except last one) */}
          {index !== arr.length - 1 && <div className="connector-line"></div>}
        </React.Fragment>
      ))}
    </div>
  );
};

export default HowItworks;
