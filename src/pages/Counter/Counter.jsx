import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    return (
        <h2 onClick={() => setCount(count + 1)} style={{ cursor: "pointer" }}>
            Count is: {count}
        </h2>
    );
}

export default Counter;
