import React, { useState } from "react";

function HogForm({ onAddHog }) {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [greased, setGreased] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();

    const newHog = {
      name: name,
      weight: Number(weight),
      specialty: specialty,
      greased: greased,
      "highest medal achieved": "none",
      image: "https://raw.githubusercontent.com/learn-co-curriculum/react-hooks-hogwild/master/public/images/babe.jpg",
    };

    onAddHog(newHog);

    setName("");
    setWeight("");
    setSpecialty("");
    setGreased(false);
  }

  return (
    <form className="ui form" onSubmit={handleSubmit} style={{ margin: "20px auto", maxWidth: "400px" }}>
      <h4>Add a New Hog</h4>

      <div className="field">
        <label htmlFor="hog-name">Name:</label>
        <input
          id="hog-name"
          type="text"
          value={name}
          onChange={(event) => setName(event.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="hog-weight">Weight:</label>
        <input
          id="hog-weight"
          type="number"
          step="0.1"
          value={weight}
          onChange={(event) => setWeight(event.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="hog-specialty">Specialty:</label>
        <input
          id="hog-specialty"
          type="text"
          value={specialty}
          onChange={(event) => setSpecialty(event.target.value)}
          required
        />
      </div>

      <div className="field">
        <label htmlFor="hog-greased">Greased?</label>
        <input
          id="hog-greased"
          type="checkbox"
          checked={greased}
          onChange={(event) => setGreased(event.target.checked)}
        />
      </div>

      <button className="ui primary button" type="submit">
        Add Hog
      </button>
    </form>
  );
}

export default HogForm;
