import React from "react";
import "./RecoveredMetals.css";

const RecoveredMetals = () => {
  return (
    <div className="recovered-main-container">
      <h1 className="recoverd-metels-heading">Recovered Metels</h1>
      <div className="recoverd-metels-container">
        <div>
          <div className="recoverd-image">
            <img src="./RML-1.png" className="rec-image"/>
          </div>
          <div>
            <img src="./RML-2.png" className="rec-image"/>
          </div>
          <div>
            <img src="./RML-3.png" className="rec-image" />
          </div>
          <div className="recoverd-image">
            <img src="./RML-4.png"  className="rec-image"/>
          </div>
        </div>

        <div>
          <img src="./Group 294.png" />
        </div>

        <div>
          <div className="recoverd-image1">
            <img src="./RMR-1.png"  className="rec-image"/>
          </div>
          <div>
            <img src="./RMR-2.png"  className="rec-image"/>
          </div>
          <div>
            <img src="./RMR-3.png" className="rec-image"/>
          </div>
          <div className="recoverd-image1">
            <img src="./RMR-4.png" className="rec-image"/>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecoveredMetals;
