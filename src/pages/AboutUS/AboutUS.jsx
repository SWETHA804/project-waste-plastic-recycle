import React from "react";
import "./AboutUS.css";

const AboutUS = () => {
  return (
    <div>
      <div className="about-us-first-container">
        <h1>About Us</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut tellus,
          luctus nec ulliamcorper mattis, pulvinar dapibus leo.
        </p>
      </div>
      <div className="about-us-main-container">
        <div className="about-us-second-container">
          <div>
            <img src="./about-us-img1.png" className="inner-img" />
          </div>
          <div className="about-us-inner-container">
            <div>
              <img src="./about-us-img2.png" className="inner-img" />
            </div>
            <div className="about-inner-container">
              <h1>About Us</h1>
              <img src="./green-tiles.png" />
              <p>
                Aliquet potenti facilisis integer impardiet sed a risus nam hac
                Varius a nisi ante fermentum aptent calss scelerisque.
                <br />
                <br />
                Finibus posuere amet litora faucibus sodlaes porta tempus
                hendrerit blandit. Conectetur turpis faucibus netus quis
                dignissim litora est. Nisi Erat lobortis amet maga liguia
                malesuada posuere. Donec commodo magnis rutrum curabitur
                facilisis at.
              </p>
              <button>Discover More</button>
            </div>
          </div>
        </div>

        <div className="about-us-innn">
          <h1>Who We are & History</h1>
          <p>
            Aliquet potenti facilisis integer impardiet sed a risus nam hac
            Varius a nisi ante fermentum aptent calss scelerisque. Finibus
            posuere amet litora faucibus sodlaes porta tempus hendrerit blandit.
            Conectetur turpis faucibus netus quis dignissim litora est. Nisi
            Erat lobortis amet maga liguia malesuada posuere. Donec commodo
            magnis rutrum curabitur facilisis at.
          </p>

          <p>
            Aliquet potenti facilisis integer impardiet sed a risus nam hac
            Varius a nisi ante fermentum aptent calss scelerisque. Finibus
            posuere amet litora faucibus sodlaes porta tempus hendrerit blandit.
            Conectetur turpis faucibus netus quis dignissim litora est. Nisi
            Erat lobortis amet maga liguia malesuada posuere. Donec commodo
            magnis rutrum curabitur facilisis at.
          </p>
        </div>
        <img src="./about-us-banner-footer.png"/>
      </div>


    <div className="aboutus-footer">
        <div>
            <img src="/vision-mission.png" className="vison-img"/>
        </div>
        <div>
            <img src="/Group 263.png"/>
        </div>
        <div className="review-container">
            <img src="/Group 266.png"/>
            <img src="/Group 267.png"/>

        </div>
    </div>

    </div>
  );
};

export default AboutUS;
