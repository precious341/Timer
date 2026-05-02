
import './index.css';




import { useState, useEffect } from "react";

export default function App() {
   const [time, setTime] = useState(0);
  const [on, setOn] = useState(false);

  useEffect(() => {
    if (!on) return;

    const id = setInterval(() => {
      setTime(t => t + 5);
    }, 1000);

    return () => clearInterval(id);
  }, [on]);

  const m = String(Math.floor(time / 60)).padStart(2, "0");
  const s = String(time % 60).padStart(2, "0");

  
  const radius = 90;
  const stroke = 10;
  const norm = 2 * Math.PI * radius;
  const progress = norm - (time % 60) / 60 * norm;

  return (
    <div className="wrapper">
      <h1> Precious Timer</h1>

      <div className="circle">
        <svg width="220" height="220">
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#eee"
            strokeWidth={stroke}
            fill="none"
          />
          <circle
            cx="110"
            cy="110"
            r={radius}
            stroke="#6c63ff"
            strokeWidth={stroke}
            fill="none"
            strokeDasharray={norm}
            strokeDashoffset={progress}
            strokeLinecap="round"
          />
        </svg>

        <div className="time">{m}:{s} <br />
       <span>min</span> :  <span>sec</span>
</div>
      </div>

      <p>{new Date().toDateString()}</p>

      <button onClick={() => setOn(!on)}>
        {on ? "Stop" : "Start"}
      </button>
    </div>
  );
}