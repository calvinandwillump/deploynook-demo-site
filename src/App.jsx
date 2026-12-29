import { useState } from "react";

function App() {
	const [count, setCount] = useState(0);

	return (
		<main>
			<h1>DeployNook demo site</h1>
			<p>A React page with no server of its own. DeployNook built it with Vite and serves the files.</p>
			<button type="button" onClick={() => setCount(count + 1)}>
				Pressed {count} {count === 1 ? "time" : "times"}
			</button>
		</main>
	);
}

export default App;
