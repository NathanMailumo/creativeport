import { useRef } from "react";
import { workProjects } from "../contents";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WorkOrbit = () => {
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
    { scope: sectionRef },
  );

  return (
    <section
      id="work"
      ref={sectionRef}
      className="work-orbit-section relative w-full min-h-screen py-8 md:py-10 px-6 sm:px-12 md:px-16 flex flex-col justify-between bg-[#eae8e3] overflow-x-clip"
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
      <div className="w-full mt-6 mb-4 md:mt-10">
        <div ref={galleryRef} className="flex items-center gap-6 w-max">
          {workProjects.map((work, i) => (
            <div
              key={work.id ?? i}
              className="rounded-md overflow-hidden bg-neutral-900 border border-black/15 select-none shrink-0"
              style={{
                width: "clamp(150px, 24vh, 280px)",
                height: "clamp(220px, 36vh, 360px)",
              }}
            >
              <img
                src={work.image}
                alt={work.title || `Poster ${i + 1}`}
                className="w-full h-full object-cover object-center pointer-events-none"
                loading={i === 0 ? "eager" : "lazy"}
                decoding="async"
                fetchPriority={i === 0 ? "high" : "auto"}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom info note */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-6">
        <span className="work-footer-item">
          [ {String(workProjects.length).padStart(2, "0")} SELECTED ARTIFACTS ]
        </span>
      </div>
    </section>
  );
};

export default WorkOrbit;
