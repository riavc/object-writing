"use client";
import { useState, useEffect } from "react";

export default function Timer() {
  //   const [timeLeft, setTimeLeft] = useState(600); // 10min = 600sec
  const [timeLeft, setTimeLeft] = useState(5);
  const [isRunning, setIsRunning] = useState(false);

  const handleStartPause = () => {
    console.log("handle  start pause");
    setIsRunning(!isRunning);
  };

  const handleStop = () => {
    console.log("stop timer");
    setIsRunning(false);
    setTimeLeft(10); // reset
  };

  const formatTime = (seconds) => {
    //   takes in seconds
    // formats to mm:ss
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  useEffect(() => {
    let timer = null;
    // if time left > 0 and isRunning = true
    // start timer
    if (timeLeft > 0 && isRunning) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false); // stops timer when it is finished
      setTimeLeft(10); // reset timer
    }
    // clean up - clear the interval;
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [isRunning, timeLeft]);
  return (
    <div>
      <p>Timer is on: {isRunning.toString()}</p>
      <p>{formatTime(timeLeft)}</p>
      {/* when running, PAUSE. when not: start */}
      <button onClick={handleStartPause}>
        {isRunning ? "Pause" : "Start"}
      </button>
      <button onClick={handleStop}>Stop</button>
    </div>
  );
}

//   timer for 10 min
// press start to start countdown
// after start, turn buttons into pause and finish
// pause -> pause timer
// finish -> stop timer, turn buttons into save
