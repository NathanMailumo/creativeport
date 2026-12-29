import { useCallback, useEffect, useRef, useState } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import WorkOrbit from "./Components/WorkOrbit";
import Work from "./Components/Work";
// import Experiments from "./Components/Experiments";
import About from "./Components/About";
import Contact from "./Components/Contact";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";
import { workProjects } from "./contents";

gsap.registerPlugin(ScrollTrigger);

function App() {
  const [selectedWork, setSelectedWork] = useState(null);
  const lenisRef = useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.6,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (selectedWork) {
      lenisRef.current?.stop();
    } else {
      lenisRef.current?.start();
    }
  }, [selectedWork]);

  const closeWork = useCallback(() => setSelectedWork(null), []);

  return (
    <div className="relative min-h-screen bg-[#eae8e3] text-zinc-950 font-sans selection:bg-[#0038ff] selection:text-white">
      <Navbar />
      <main className="w-full">
        <Home projects={workProjects} onSelectWork={setSelectedWork} />
        <WorkOrbit onSelectWork={setSelectedWork} />
        {/* <Experiments /> */}
        <About />
        <Contact />
      </main>
      {selectedWork && (
        <Work project={selectedWork} onClose={closeWork} />
      )}
    </div>
  );
}

export default App;
