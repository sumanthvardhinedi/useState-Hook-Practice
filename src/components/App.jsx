import React, { useState } from "react";

function App() {
  const [time, setTime] = useState("TIME");
  function getTime() {
    const ctime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit", //if need then remove from []...
      second: "2-digit",
      hour12: false, // <- 24-hour format
    });
    setTime(ctime);
  }

  return (
    <div className="container">
      <h1>{time}</h1>
      <button onClick={getTime}>Get Time</button>
    </div>
  );
}

export default App;
