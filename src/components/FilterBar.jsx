import React from "react";

function FilterBar({ showGreasedOnly, onGreasedChange, sortBy, onSortChange }) {
  return (
    <div style={{ margin: "20px 0" }}>
      <label htmlFor="greased-filter">Greased Pigs Only?</label>
      <input
        id="greased-filter"
        type="checkbox"
        checked={showGreasedOnly}
        onChange={(event) => onGreasedChange(event.target.checked)}
        style={{ marginLeft: "8px", marginRight: "20px" }}
      />

      <label htmlFor="sort-by">Sort by:</label>
      <select
        id="sort-by"
        value={sortBy}
        onChange={(event) => onSortChange(event.target.value)}
        style={{ marginLeft: "8px" }}
      >
        <option value="none">None</option>
        <option value="name">Name</option>
        <option value="weight">Weight</option>
      </select>
    </div>
  );
}

export default FilterBar;
