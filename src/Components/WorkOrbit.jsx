import { useRef } from "react";
import { workProjects } from "../contents";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WorkOrbit = ({ projects = workProjects, onSelectWork }) => {
  const sectionRef = useRef(null);
  const galleryRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      const container = galleryRef.current;
      if (!section || !container) return;

      const getScrollAmount = () =>
        Math.max(0, container.scrollWidth - section.clientWidth + 64);

      const tween = gsap.to(container, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${getScrollAmount()}`,
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top 75%",
          once: true,
        },
      });

      introTl
        .fromTo(
          ".work-intro-item",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: "power2.out",
          },
        )
        .fromTo(
          ".work-title",
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          },
          "+=0.04",
        )
        .fromTo(
          ".work-surface-label",
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            ease: "power2.out",
          },
          "<0.12",
        )
        .fromTo(
          ".work-footer-item",
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: "power2.out",
          },
          "<0.08",
        );

      ScrollTrigger.refresh();

      return () => {
        introTl.kill();
        tween.kill();
      };
    },
    { scope: sectionRef, dependencies: [projects] },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="work-orbit-section relative w-full px-6 sm:px-12 md:px-16 flex flex-col justify-between bg-[#eae8e3] overflow-x-clip"
      style={{
        minHeight: "max(100vh, 38rem)",
        paddingTop: "clamp(4.25rem, 7vh, 4.75rem)",
        paddingBottom: "clamp(1rem, 4vh, 2.25rem)",
      }}
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-6 text-xs font-mono tracking-widest text-zinc-700 uppercase">
          <span className="work-intro-item">01 / INDEX</span>
          <span className="work-intro-item text-zinc-500">
            SELECTED PRACTICE
          </span>
        </div>
        <p className="work-intro-item text-xs font-mono text-zinc-600 max-w-xs leading-relaxed text-left sm:text-right">
          A collection of visual identities, digital artifacts and
          self-initiated investigations.
        </p>
      </div>

      {/* Main Title */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2
          className="work-title font-serif uppercase tracking-tight text-zinc-950"
          style={{
            fontSize: "clamp(3rem, min(11vh, 9vw), 8rem)",
            lineHeight: 0.88,
          }}
        >
          WORK, IN
          <br />
          <span className="italic font-normal">ORBIT.</span>
        </h2>
        <span className="work-surface-label text-xs font-mono uppercase tracking-widest text-zinc-600 self-start md:self-end pb-2">
          SURFACE VIEW ↗
        </span>
      </div>

      {/* Horizontal Poster Strip */}
      <div
        className="w-full shrink-0"
        style={{
          marginTop: "clamp(1rem, 4vh, 2.5rem)",
          marginBottom: "clamp(0.75rem, 2vh, 1.5rem)",
        }}
      >
        <div ref={galleryRef} className="flex items-center gap-6 w-max">
          {projects.map((work, i) => (
            <button
              type="button"
              key={work.id ?? i}
              onClick={() => onSelectWork(work)}
              aria-label={`View details for ${work.title}`}
              className="group relative z-0 rounded-md overflow-hidden bg-neutral-900 border border-black/15 select-none shrink-0 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-20 hover:-translate-y-3 hover:scale-[1.025] hover:shadow-[0_24px_60px_rgba(0,0,0,0.3)] focus-visible:z-20 focus-visible:-translate-y-3 focus-visible:scale-[1.025] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0038ff] motion-reduce:transition-none"
              style={{
                width: "clamp(220px, 32vh, 340px)",
                height: "clamp(280px, 46vh, 500px)",
              }}
            >
              <img
                src={work.image}
                alt={work.title || `Poster ${i + 1}`}
                className="pointer-events-none h-full w-full object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06] group-focus-visible:scale-[1.06] motion-reduce:transition-none"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={i === 0 ? "high" : "auto"}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100 group-focus-visible:opacity-100"
              />
              <span className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 text-left text-xs font-mono uppercase tracking-widest text-white opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 sm:inset-x-5 sm:bottom-5 sm:text-sm motion-reduce:transition-none">
                {work.title}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Bottom info note */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-6">
        <span className="work-footer-item">
          [ {String(projects.length).padStart(2, "0")} SELECTED ARTIFACTS ]
        </span>
        <span>[CLICK ANY TO OPEN]</span>
      </div>
    </section>
  );
};

export default WorkOrbit;
