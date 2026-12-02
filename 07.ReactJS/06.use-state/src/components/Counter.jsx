import { useState } from "react";

export default function Counter() {
	const [num, setNum] = useState(0);

	const increment = () => {
		setNum(num + 1);
	};

	const decrement = () => {
		setNum(num - 1);
	};
	return (
		<>
			<button onClick={increment}>increment</button>

			<span>{num}</span>

			<button onClick={decrement}>decrement</button>
		</>
	);
}
