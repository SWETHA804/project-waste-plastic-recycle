import React from "react";
import { TiArrowRight } from "react-icons/ti";

import "./Home.css";
import HowItworks from "../HomeItWorks/HowItworks";
import RecoveredMetals from "../RecoveredMetals/RecoveredMetals";
import EnvironmentalImpact from "../EnvironmentalImpact/EnvironmentalImpact";
import FAQ from "../FAQ/FAQ"

const Home = () => {
  return (
    <div className="home-main-container">

      {/* TOP HERO SECTION */}
      <div className="home-container">

        {/* LEFT IMAGE */}
        <div className="home-left-container">
          <img src="./2148996978 1.png" className="home-first-image" />
        </div>

        {/* CENTER TEXT */}
        <div className="home-middle-container">
          <h1 className="main-title">Waste Plastic</h1>

          <div className="recycle-row">
            <img src="./HL-2.png" className="recycle-icon" />
            <h1 className="sub-title">Recycle to</h1>
          </div>

          <div className="making-shoe">
            Making Shoes
          </div>
        </div>

        {/* RIGHT SIDE IMAGES */}
        <div className="home-right-container">
          <div className="right-container-1">
            <div className="right-inner-container">
              <img src="./HR-1.png" className="right-img" />
              <div className="right-icon-container">
                <TiArrowRight />
              </div>
            </div>

            <div className="right-inner-container">
              <img src="./HR-2.png" className="right-img" />
              <div className="right-icon-container">
                <TiArrowRight />
              </div>
            </div>

            <div className="right-inner-container">
              <img src="./HR-3.png" className="right-img" />
            </div>
          </div>

          <div className="right-container-bottom">
            <img src="./HB-2.png" className="right-bottom-img" />
          </div>
        </div>
      </div>

      {/* PARAGRAPH */}
      <div className="paragraph-container">
        <p>
          Transforming waste plastic into eco-friendly shoes. We’re committed to 
          sustainability, using recycled plastic to craft durable, stylish 
          footwear. Join us in reducing waste and treading lightly on the 
          environment.
        </p>
      </div>

      {/* SECTIONS */}
      <HowItworks />
      <RecoveredMetals />
      <EnvironmentalImpact/>
      <FAQ/>
    </div>
  );
};

export default Home;
