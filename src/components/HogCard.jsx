import React from "react";

function HogCard({ hog }) {
  return (
    <div className="ui eight wide column">
      <div aria-label="hog card" className="ui card">
        <div className="image">
          <img src={hog.image} alt={"Photo of " + hog.name} />
        </div>
        <div className="content">
          <h3>{hog.name}</h3>
        </div>
      </div>
    </div>
  );
}

export default HogCard;
