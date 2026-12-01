import { useEffect } from "react";
import Navbar from "./Components/Navbar";
import Home from "./Components/Home";
import WorkOrbit from "./Components/WorkOrbit";
import Experiments from "./Components/Experiments";
import About from "./Components/About";
import Contact from "./Components/Contact";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import gsap from "gsap";

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 0.8,
      smoothWheel: true,
    });

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-[#eae8e3] text-zinc-950 font-sans selection:bg-[#0038ff] selection:text-white">
      <Navbar />
      <main className="w-full">
        <Home />
        <WorkOrbit />
        <Experiments />
        <About />
        <Contact />
      </main>
    </div>
  );
}

export default App;
