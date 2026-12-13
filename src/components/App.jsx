import React, { useState } from "react";
import Nav from "./Nav";
import FilterBar from "./FilterBar";
import HogForm from "./HogForm";
import HogList from "./HogList";

import hogs from "../porkers_data";

function App() {
	const [hogList, setHogList] = useState(hogs);
	const [hiddenHogs, setHiddenHogs] = useState([]);
	const [showGreasedOnly, setShowGreasedOnly] = useState(false);
	const [sortBy, setSortBy] = useState("none");

	function handleHideHog(hogName) {
		setHiddenHogs([...hiddenHogs, hogName]);
	}

	function handleAddHog(newHog) {
		setHogList([...hogList, newHog]);
	}

	const visibleHogs = hogList.filter((hog) => {
		if (hiddenHogs.includes(hog.name)) {
			return false;
		}
		if (showGreasedOnly && !hog.greased) {
			return false;
		}
		return true;
	});

	const sortedHogs = [...visibleHogs].sort((a, b) => {
		if (sortBy === "name") {
			return a.name.localeCompare(b.name);
		}
		if (sortBy === "weight") {
			return a.weight - b.weight;
		}
		return 0;
	});

	return (
		<div className="App">
			<Nav />
			<FilterBar
				showGreasedOnly={showGreasedOnly}
				onGreasedChange={setShowGreasedOnly}
				sortBy={sortBy}
				onSortChange={setSortBy}
			/>
			<HogForm onAddHog={handleAddHog} />
			<HogList hogs={sortedHogs} onHideHog={handleHideHog} />
		</div>
	);
}

export default App;
