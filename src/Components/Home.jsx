import React, { useRef } from 'react';
import { homeCards } from '../contents';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/all';

gsap.registerPlugin(ScrollTrigger, SplitText);

const Home = ({ isUnfolded }) => {
  const containerRef = useRef(null);

  useGSAP(
    () => {
      if (!isUnfolded) {
        return;
      }

      gsap.set('#homeText h1', { opacity: 1, visibility: 'visible' });

      const splitTitle = new SplitText('#homeText h1', { type: 'words' });

      const entranceTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      entranceTl
        .fromTo(
          '#subhome1',
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.6 }
        )

        // STEP 1: Home text words enter ONE BY ONE
        .fromTo(
          splitTitle.words,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.75,
            stagger: 0.12, 
          },
          '+=0.1'
        )

        .fromTo(
          '.home-desc',
          {
            opacity: 0,
            y: 25,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power2.out',
          },
          '+=0.15' 
        )

        .fromTo(
          '.gallery-card',
          {
            opacity: 0,
            y: 65,
            scale: 0.9,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.95,
            stagger: 0.08, 
            ease: 'power2.out',
          },
          '+=0.2' 
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.2,
        },
      });

      scrollTl
        .to('#homeText', {
          y: -60,
          opacity: 0.15,
          ease: 'power1.out',
        })
        .to(
          '#subhome1',
          {
            y: -30,
            opacity: 0,
            ease: 'power1.out',
          },
          0
        )
        .to(
          '.home-gallery-arc',
          {
            y: -40,
            scale: 1.04,
            ease: 'none',
          },
          0
        );

      return () => {
        splitTitle.revert();
      };
    },
    { scope: containerRef, dependencies: [isUnfolded] }
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="home-section w-full min-h-screen pt-28 pb-16 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-between"
    >
      <div className="home-badge mb-3" id="subhome1">
        <span className="text-xs md:text-sm font-sans font-medium tracking-wide text-zinc-600 uppercase">
          Today&apos;s Pick
        </span>
      </div>

      <div id="homeText">
        <h1 className="home-title text-center text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-serif tracking-tight text-zinc-950 leading-[0.92]">
          Welcome To My
          <br />
          <span className="italic">Gallery</span>
        </h1>

        <p className="home-desc text-center text-xs sm:text-sm md:text-base font-sans font-normal text-zinc-600 max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
          Explore a collection where art and design merge to shape what&apos;s next. This gallery isn&apos;t just about visuals.
        </p>
      </div>

      <div
        id="homegallery"
        className="home-gallery-wrapper w-full mt-10 md:mt-16 overflow-x-auto lg:overflow-visible py-8 flex items-center justify-center"
      >
        <div
          className="home-gallery-arc flex items-center justify-center gap-3 sm:gap-4 md:gap-5 lg:gap-6 px-4"
          style={{ perspective: '1100px', transformStyle: 'preserve-3d' }}
        >
          {homeCards.map((card, idx) => (
            <div
              key={card.id}
              data-index={idx}
              className={`gallery-card relative flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_20px_50px_-10px_rgba(0,0,0,0.18)] bg-zinc-200 ${card.sizeClass}`}
              style={{
                transform: card.transform,
                transformStyle: 'preserve-3d',
                willChange: 'transform',
              }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-full object-cover object-center select-none pointer-events-none"
                loading="eager"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-white/10 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
