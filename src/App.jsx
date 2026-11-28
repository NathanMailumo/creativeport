import React from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import WorkOrbit from "./Components/WorkOrbit";
import Experiments from "./Components/Experiments";
import About from "./Components/About";
import Contact from "./Components/Contact";

function App() {
  return (
    <div className="relative min-h-screen bg-[#eae8e3] text-zinc-950 font-sans selection:bg-[#0038ff] selection:text-white">
      {/* Global Minimal Navigation */}
      <Navbar />

      {/* Main Pages Flow */}
      <main className="w-full">
        {/* Dedicated Home Section (Award Winning Creators 3D Curved Gallery) */}
        <Home />

        {/* 01 / INDEX: WORK, IN ORBIT (Complete Isometric Diagonal Poster Cascade) */}
        <WorkOrbit />

        {/* 02 / EXPERIMENTS: PLAY IS A SERIOUS METHOD. */}
        <Experiments />

        {/* 03 / ABOUT: I WORK ACROSS DISCIPLINES TO MAKE VISUAL SYSTEMS THAT FEEL ALIVE. */}
        <About />

        {/* 04 / CONTACT: LET'S MAKE SOMETHING UNEXPECTED. */}
        <Contact />
      </main>
    </div>
  );
}

export default App;
