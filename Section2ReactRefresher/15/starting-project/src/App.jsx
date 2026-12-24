import { useState } from "react";
import Post from "./components/Post";
import TestModal from "./components/TestModal";

function App() {
	const [isOPen, setIsOpen] = useState(false);

  return (
		<div>
			<h1>Hello World!</h1>
			{isOPen && <TestModal setIsOpen={setIsOpen} />}
			<button onClick={() => setIsOpen(!isOPen)}>Show modal</button>
			<Post/>
		</div>
	)
}

export default App;
