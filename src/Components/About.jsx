import { useRef } from 'react';
import { capabilities, currently } from '../contents';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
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
          '.about-intro-item',
          { autoAlpha: 0, y: 14 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: 'power2.out',
          }
        )
        .fromTo(
          '.about-title-line',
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
          '.about-body-item',
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '<0.12'
        )
        .fromTo(
          '.about-list-item',
          { autoAlpha: 0, y: 8 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.25,
            stagger: 0.05,
            ease: 'power2.out',
          },
          '<0.08'
        );

      return () => introTl.kill();
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} id="about" className="w-full min-h-screen bg-[#eae8e3] text-zinc-950 py-20 px-6 sm:px-12 md:px-16 flex flex-col justify-between border-b border-zinc-300/80">
      {/* Top Header */}
      <div className="border-b border-zinc-300/80 pb-6">
        <span className="about-intro-item text-xs font-mono tracking-widest text-zinc-600 uppercase">
          03 / ABOUT
        </span>
      </div>

      {/* Main Statement in Instrument Serif */}
      <div className="my-16 max-w-6xl">
        <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-[96px] font-serif uppercase tracking-tight text-zinc-950 leading-[0.94]">
          <span className="about-title-line block">I WORK ACROSS DISCIPLINES</span>
          <span className="about-title-line block">TO MAKE</span>
          <span className="about-title-line block text-[#0038ff] italic font-normal">
            VISUAL SYSTEMS THAT
          </span>
          <span className="about-title-line block text-[#0038ff]">
            FEEL ALIVE.
          </span>
        </h2>
      </div>

      {/* Horizontal Divider */}
      <div className="w-full border-t border-zinc-400/60 pt-10 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          
          {/* Column 1: Philosophy */}
          <div className="md:col-span-6">
            <p className="about-body-item text-sm sm:text-base text-zinc-800 leading-relaxed font-normal max-w-lg">
              My practice moves between graphic design, art direction, digital image making and motion. I&apos;m interested in what happens when clarity meets ambiguity.
            </p>
          </div>

          {/* Column 2: Capabilities mapped from contents.js */}
          <div className="md:col-span-3">
            <h4 className="about-body-item text-xs font-mono tracking-widest text-zinc-500 uppercase mb-4">
              CAPABILITIES
            </h4>
            <ul className="text-xs sm:text-sm text-zinc-800 space-y-2 font-medium">
              {capabilities.map((item, idx) => (
                <li className="about-list-item" key={idx}>{item}</li>
              ))}
            </ul>
          </div>

          {/* Column 3: Currently mapped from contents.js */}
          <div className="md:col-span-3">
            <h4 className="about-body-item text-xs font-mono tracking-widest text-zinc-500 uppercase mb-4">
              CURRENTLY
            </h4>
            <ul className="text-xs sm:text-sm text-zinc-800 space-y-2 font-medium">
              {currently.map((item, idx) => (
                <li className="about-list-item" key={idx}>{item}</li>
              ))}
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
