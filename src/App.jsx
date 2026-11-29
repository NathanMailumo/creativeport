import React, { useState, useEffect } from "react";
import UnfoldCover from "./Components/UnfoldCover";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import WorkOrbit from "./Components/WorkOrbit";
import Experiments from "./Components/Experiments";
import About from "./Components/About";
import Contact from "./Components/Contact";
import { ScrollTrigger } from "gsap/ScrollTrigger";

function App() {
  const [isUnfolded, setIsUnfolded] = useState(false);

  useEffect(() => {
    if (!isUnfolded) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isUnfolded]);

  const handleUnfold = () => {
    setIsUnfolded(true);
    setTimeout(() => {
      ScrollTrigger.refresh();
    }, 600);
  };

  return (
    <div className="relative min-h-screen bg-[#eae8e3] text-zinc-950 font-sans selection:bg-[#0038ff] selection:text-white">
      <UnfoldCover isUnfolded={isUnfolded} onUnfold={handleUnfold} />
      <Navbar />
      <main className="w-full">
        <Home isUnfolded={isUnfolded} />
        <WorkOrbit />
        <Experiments />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
