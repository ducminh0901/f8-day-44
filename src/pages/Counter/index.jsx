import { useState } from "react";
import Counter from "./Counter";

function CounterPage() {
    const [counterKey, setCounterKey] = useState(0);

    const handleReset = () => {
        setCounterKey(counterKey + 1);
    };
    return (
        <div>
            <Counter key={counterKey} />

            <button onClick={handleReset}>Reset</button>
        </div>
    );
}

export default CounterPage;
