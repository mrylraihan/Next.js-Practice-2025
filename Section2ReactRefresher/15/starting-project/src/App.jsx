import { useState } from "react";
import Post from "./components/Post";

function App() {
  const [toggle, setToggle] = useState(true);
  return (
		<div>
			<h1>Hello World!</h1>
			<button onClick={() => setToggle(!toggle)}>Toggle</button>
			{toggle && <Post/>}
		</div>
	)
}

export default App;
