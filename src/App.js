import { useEffect, useState } from "react";

export default function App() {
  const [advise, setAdvise] = useState("");
  const [count, setCount] = useState(0);
  async function getAdvise() {
    const res = await fetch("https://api.adviceslip.com/advice");
    const data = await res.json();
    setAdvise(data.slip.advice);
    setCount((count) => count + 1);
  }

  useEffect(function () {
    getAdvise();
  }, []);

  return (
    <div>
      <button onClick={getAdvise}>Get advice</button>
      <h1>{advise}</h1>
      <Message count={count} />
    </div>
  );
}

function Message(props) {
  return <h2> Number of time getAdvice Called {props.count}</h2>;
}
