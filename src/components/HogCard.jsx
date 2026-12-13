import React, { useState } from "react";

function HogCard({ hog, onHideHog }) {
  const [showDetails, setShowDetails] = useState(false);

  function handleCardClick() {
    setShowDetails(!showDetails);
  }

  function handleHideClick(event) {
    event.stopPropagation();
    onHideHog(hog.name);
  }

  return (
    <div className="ui eight wide column">
      <div
        aria-label="hog card"
        className="ui card"
        onClick={handleCardClick}
      >
        <div className="image">
          <img src={hog.image} alt={"Photo of " + hog.name} />
        </div>
        <div className="content">
          <h3>{hog.name}</h3>
          {showDetails && (
            <div className="description">
              <p>Specialty: {hog.specialty}</p>
              <p>{hog.weight}</p>
              <p>{hog.greased ? "Greased" : "Nongreased"}</p>
              <p>{hog["highest medal achieved"]}</p>
            </div>
          )}
        </div>
        <div className="extra content">
          <button className="ui button" onClick={handleHideClick}>
            Hide Me
          </button>
        </div>
      </div>
    </div>
  );
}

export default HogCard;
