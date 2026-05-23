"use client";
import React, { useState } from "react";
import Header from "./Header";
import Navigation from "./Navigation";

function Main() {
  const [toogle, setToggle] = useState(false);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };
  return (
    <div className={toogle ? "sidebar-icon-only" : ""}>
      <Header handleToggle={handleToggle} />
      <Navigation toogle={toogle} />
    </div>
  );
}

export default Main;