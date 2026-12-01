import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Experiments = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      const introTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 75%',
          once: true,
        },
      });

      introTl
        .fromTo(
          '.experiments-intro-item',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: 'power2.out',
          }
        )
        .fromTo(
          '.experiments-title-line',
          { autoAlpha: 0, y: 28 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.1,
            ease: 'power3.out',
          },
          '+=0.05'
        )
        .fromTo(
          '.experiments-card-meta',
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '<0.12'
        )
        .fromTo(
          '.experiments-ribbon-text, .experiments-bottom-copy',
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.08'
        )
        .fromTo(
          '.experiments-footer-item',
          { autoAlpha: 0, y: 10 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.08'
        );

      return () => introTl.kill();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="experiments" className="w-full min-h-screen bg-[#0d0d0f] text-white py-20 px-6 sm:px-12 md:px-16 flex flex-col justify-between border-b border-zinc-800">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-zinc-800 pb-6">
        <span className="experiments-intro-item text-xs font-mono tracking-widest text-zinc-400 uppercase">
          02 / EXPERIMENTS
        </span>
        <p className="experiments-intro-item text-xs font-mono text-zinc-400 max-w-xs leading-relaxed text-left sm:text-right">
          An active lab for visual investigations, material studies, and digital corruptions.
        </p>
      </div>

      {/* Headline in Instrument Serif */}
      <div className="mt-12 max-w-4xl">
        <h2 className="text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-serif uppercase tracking-tight text-white leading-[0.92]">
          <span className="experiments-title-line block">PLAY IS A</span>
          <span className="experiments-title-line block italic font-normal">
            SERIOUS METHOD.
          </span>
        </h2>
      </div>

      {/* Collage of Experimental Cards */}
      <div className="experiments-collage relative w-full max-w-6xl mx-auto my-16 py-8 flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
        
        {/* Left Card: EXP. 017 / MATERIAL */}
        <div className="exp-card-left relative w-full max-w-sm sm:max-w-md bg-zinc-900 rounded-sm overflow-hidden border border-white/10 shadow-2xl">
          <div className="relative h-96 sm:h-[450px] overflow-hidden">
            <img
              src="/posters/hours/AFTER-HOURS.jpg"
              alt="Material study"
              className="w-full h-full object-cover object-center filter grayscale contrast-125"
            />
            {/* Dark gradient & texture overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30" />
            
            {/* Big 17 in background */}
            <span className="absolute bottom-4 right-4 text-7xl font-black text-white/20 select-none">
              17
            </span>
          </div>

          <div className="p-4 bg-zinc-950 flex items-center justify-between border-t border-white/10 text-[10px] font-mono text-zinc-400 uppercase">
            <span className="experiments-card-meta">EXP. 017 / MATERIAL</span>
            <span className="experiments-card-meta">EXP. 022 / TYPE STUDY</span>
          </div>
        </div>

        {/* Right Card: EXP. 031 / OPTICAL LOOP */}
        <div className="exp-card-right relative w-full max-w-sm sm:max-w-md bg-[#f6f6f6] text-black rounded-sm overflow-hidden border border-white/10 shadow-2xl flex flex-col justify-between">
          <div className="relative h-96 sm:h-[450px] flex items-center justify-center p-6 bg-white overflow-hidden">
            {/* Concentric optical loop SVG */}
            <svg
              className="w-full h-full"
              viewBox="0 0 300 300"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {[...Array(16)].map((_, i) => (
                <circle
                  key={i}
                  cx="150"
                  cy="150"
                  r={15 + i * 8.5}
                  stroke="#18181b"
                  strokeWidth="1.2"
                  strokeDasharray={i % 2 === 0 ? '4 2' : 'none'}
                />
              ))}
              {/* Electric blue focal circle */}
              <circle cx="150" cy="150" r="38" fill="#0038ff" />
            </svg>
          </div>

          <div className="p-4 bg-zinc-100 flex items-center justify-between border-t border-zinc-200 text-[10px] font-mono text-zinc-600 uppercase">
            <span className="experiments-card-meta">EXP. 031 / OPTICAL LOOP</span>
            <span className="experiments-card-meta">0.003 HZ</span>
          </div>
        </div>

        {/* Overlapping Electric Blue Ribbon */}
        <div className="exp-ribbon absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl bg-[#0038ff] text-white py-4 px-8 shadow-[0_20px_50px_rgba(0,56,255,0.4)] z-20 flex items-center justify-center transform -rotate-1 select-none pointer-events-none">
          <h3 className="experiments-ribbon-text text-xl sm:text-3xl md:text-4xl font-black uppercase tracking-tight text-center">
            FORM FOLLOWS FEELING —
          </h3>
        </div>

        {/* Bottom overlapping card: MAKE ROOM */}
        <div className="exp-bottom-tag absolute -bottom-6 left-1/2 -translate-x-1/2 z-30 bg-white text-zinc-950 px-8 py-3 border border-zinc-300 shadow-xl flex items-center gap-6">
          <span className="experiments-bottom-copy text-lg sm:text-2xl font-black tracking-tighter uppercase">
            MAKE ROOM
          </span>
          <span className="hidden sm:inline-block w-16 h-4 bg-[repeating-linear-gradient(90deg,#000,#000_2px,transparent_2px,transparent_4px)]" />
        </div>

      </div>

      {/* Footer Meta */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-6 border-t border-zinc-800">
        <span className="experiments-footer-item">ARCHIVE LAB / 2025</span>
        <span className="experiments-footer-item">CONTINUOUS GENERATION</span>
      </div>
    </section>
  );
};

export default Experiments;
