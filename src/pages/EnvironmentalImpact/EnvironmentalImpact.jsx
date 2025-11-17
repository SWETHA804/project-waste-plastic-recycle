import React, { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./EnvironmentalImpact.css";

const data = [
  {
    text: "Amazing shoes that not only look great but also support recycling efforts. I love wearing these eco-friendly shoes while knowing I'm making a positive impact on the environment.",
    name: "Terry Guerrero",
    title: "Associate Environmental Professional",
    avatar: "./avatar1.png",
  },
  {
    text: "Amazing shoes that not only look great but also support recycling efforts. I love wearing these eco-friendly shoes while knowing I'm making a positive impact on the environment.",
    name: "Lori Estrada",
    title: "ASR Certified Sustainability Professional",
    avatar: "./avatar2.png",
  },
];

const EnvironmentalImpact = () => {
  const [slide, setSlide] = useState(0);

  const next = () => setSlide((prev) => (prev === data.length - 2 ? 0 : prev + 1));
  const prev = () => setSlide((prev) => (prev === 0 ? data.length - 2 : prev - 1));

  return (
    <div className="impact-wrapper">

      {/* TOP SECTION */}
      <div className="impact-top">
        <img src="./Group.png" className="eco-badge" />

        <h1 className="impact-title">Environmental Impact</h1>

        <p className="impact-desc">
          Recycling plastic to make shoes significantly reduces plastic waste,
          lowers carbon emissions and contributes to a more sustainable fashion
          industry, promoting a better environment.
        </p>

        <div className="impact-stats">
          <div className="stat-box">
            <h1>30%</h1>
            <p>REDUCE PLASTIC WASTE</p>
          </div>

          <div className="stat-box">
            <h1>50%</h1>
            <p>PLASTIC POLLUTION FREE</p>
          </div>

          <div className="stat-box">
            <h1>20%</h1>
            <p>REDUCE CARBON EMISSIONS</p>
          </div>
        </div>
      </div>

      {/* TESTIMONIALS */}
      <h2 className="testimonial-title">Testimonials</h2>

      <div className="testimonial-slider">
        <div className="arrow-group">
          <button className="arrow-btn" onClick={prev}>
            <FaArrowLeft />
          </button>

          <button className="arrow-btn" onClick={next}>
            <FaArrowRight />
          </button>
        </div>

        <div className="testimonial-list" style={{ transform: `translateX(-${slide * 52}%)` }}>
          {data.map((item, index) => (
            <div className="testimonial-card" key={index}>
              <p className="testimonial-text">{item.text}</p>

              <div className="testimonial-user">
                <img src={item.avatar} className="avatar" />
                <div>
                  <h4>{item.name}</h4>
                  <p>{item.title}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

export default EnvironmentalImpact;
