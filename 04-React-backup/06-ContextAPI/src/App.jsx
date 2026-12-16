import React, { useState } from "react";
import { Navbar } from "./components/Navbar";

const App = () => {
  const [theam, settheam] = useState("Light");

  const getdata = (newtheam) => {
    settheam(newtheam);
  };
  return (
    <div>
      <h1 className="text-4xl font-semibold">Theam is {theam} </h1>
      <Navbar getdata={getdata} />
    </div>
  );
};

export default App;
