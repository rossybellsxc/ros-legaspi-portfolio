import React from "react";
import AboutMe from "./AboutMe";
import FloatingIcons from "./FloatingIcons";
import Sidebar from "./Sidebar";

const App = () => {
  return (
    <div className="flex">
      <Sidebar />
      <AboutMe />
      <FloatingIcons />
    </div>
  );
};

export default App;
