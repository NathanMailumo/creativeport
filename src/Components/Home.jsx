import { useRef } from "react";
import { homeCards, workProjects } from "../contents";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/all";
import OrbitalCarousel from "./OrbitalCarousel";

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = ({ projects = workProjects, onSelectWork }) => {
  const containerRef = useRef(null);

  const getProjectForCard = (card) =>
    projects.find(
      (project) =>
        project.image === card.image ||
        project.title?.toLowerCase() === card.title.toLowerCase() ||
        project.title?.toLowerCase().includes(card.title.toLowerCase()),
    ) || {
      id: card.id,
      title: card.title,
      category: card.category,
      image: card.image,
      description: "A featured design from the homepage gallery.",
    };

  useGSAP(
    () => {
      gsap.set("#homeText h1", { opacity: 1, visibility: "visible" });

      const splitTitle = new SplitText("#homeText h1", { type: "words" });

      const entranceTl = gsap.timeline({
        defaults: { ease: "power3.out" },
      });

      entranceTl
        .fromTo(
          "#subhome1",
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.3 },
        )
        .fromTo(
          splitTitle.words,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
          },
          "+=0.05",
        )
        .fromTo(
          ".home-desc",
          { opacity: 0, y: 25 },
          {
            opacity: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          "+=0.05",
        )
        .fromTo(
          ".home-orbital-wrap",
          { opacity: 0, y: 36, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.5,
            ease: "power2.out",
          },
          "+=0.05",
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: "#home",
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      scrollTl
        .to("#homeText", {
          y: -60,
          opacity: 0.15,
          ease: "power1.out",
        })
        .to(
          "#subhome1",
          {
            y: -30,
            opacity: 0,
            ease: "power1.out",
          },
          0,
        )
        .to(
          ".home-orbital-wrap",
          {
            y: -36,
            scale: 1.03,
            ease: "none",
          },
          0,
        );

      return () => {
        splitTitle.revert();
      };
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="home-section w-full min-h-screen md:pt-28 md:pb-14 px-4 sm:px-8 md:px-12 overflow-x-clip pt-24 sm:pt-28"
    >
      {/* <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-10 items-center"> */}
        <div id="homeText" className="flex flex-col items-center min-w-0 text-left">
          <h1 className="home-title text-center text-5xl max-w-lg mb-3 sm:text-7xl md:text-8xl lg:text-[96px] font-serif tracking-tight text-zinc-950 leading-[0.92]">
            Welcome To My
            {/* <br /> */}
            <span className="italic"> Gallery</span>
          </h1>

          <p className="home-desc text-center text-xs sm:text-sm md:text-base font-sans font-normal text-zinc-600 max-w-lg mx-auto mt-4 sm:mt-5 leading-relaxed">
            Graphic posters I’ve made for events, moods, and ideas that wouldn’t
            sit still—from rough layouts to finished prints
          </p>
        </div>

        <div id="homegallery" className="home-orbital-wrap md:mt-10 w-full">
          <OrbitalCarousel
            items={homeCards}
            onSelectActive={(card) => onSelectWork?.(getProjectForCard(card))}
          />
        </div>
      {/* </div> */}
    </section>
  );
};

export default Home;
