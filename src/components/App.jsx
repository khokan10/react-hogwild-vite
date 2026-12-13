import React, { useState } from "react";
import Nav from "./Nav";
import HogList from "./HogList";

import hogs from "../porkers_data";

function App() {
	const [hogList, setHogList] = useState(hogs);
	const [hiddenHogs, setHiddenHogs] = useState([]);

	function handleHideHog(hogName) {
		setHiddenHogs([...hiddenHogs, hogName]);
	}

	const visibleHogs = hogList.filter((hog) => {
		return !hiddenHogs.includes(hog.name);
	});

	return (
		<div className="App">
			<Nav />
			<HogList hogs={visibleHogs} onHideHog={handleHideHog} />
		</div>
	);
}

export default App;
