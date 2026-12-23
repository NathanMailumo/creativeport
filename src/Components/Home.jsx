import { useRef } from 'react';
import { homeCards, workProjects } from '../contents';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/all';
import './Home.css';

gsap.registerPlugin(ScrollTrigger, SplitText);

const mobileArcTransforms = [
  'perspective(900px) rotateY(24deg) rotateZ(-7deg) translateY(10px)',
  'perspective(900px) rotateY(0deg) rotateZ(0deg) translateY(-8px)',
  'perspective(900px) rotateY(-24deg) rotateZ(7deg) translateY(10px)',
];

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
      description: 'A featured design from the homepage gallery.',
    };

  useGSAP(
    () => {
      // if (!isUnfolded) {
      //   return;
      // }

      gsap.set('#homeText h1', { opacity: 1, visibility: 'visible' });

      const splitTitle = new SplitText('#homeText h1', { type: 'words' });

      const entranceTl = gsap.timeline({
        defaults: { ease: 'power3.out' },
      });

      entranceTl
        .fromTo(
          '#subhome1',
          { opacity: 0, y: -20 },
          { opacity: 1, y: 0, duration: 0.3 }
        )
        .fromTo(
          splitTitle.words,
          {
            opacity: 0,
            y: 40,
          },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.08,
          },
          '+=0.05'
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
            duration: 0.3,
            ease: 'power2.out',
          },
          '+=0.05'
        )
        .fromTo(
          '.home-mobile-card',
          {
            opacity: 0,
            y: 35,
            scale: 0.96,
          },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.35,
            stagger: 0.08,
            ease: 'power2.out',
          },
          '+=0.05'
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
            duration: 0.4,
            stagger: 0.06,
            ease: 'power2.out',
          },
          '+=0.05'
        );

      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: '#home',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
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
    { scope: containerRef }
  );

  return (
    <section
      ref={containerRef}
      id="home"
      className="home-section w-full pt-28 pb-6 md:min-h-screen md:pb-16 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-start md:justify-between"
    >
      <div className="home-badge mb-3" id="subhome1">
        <span className="text-xs md:text-sm font-sans font-medium tracking-wide text-zinc-600 uppercase">
          Today's Pick
        </span>
      </div>

      <div id="homeText">
        <h1 className="home-title text-center text-5xl sm:text-7xl md:text-8xl lg:text-[96px] font-serif tracking-tight text-zinc-950 leading-[0.92]">
          Welcome To My
          <br />
          <span className="italic">Gallery</span>
        </h1>

        <p className="home-desc text-center text-xs sm:text-sm md:text-base font-sans font-normal text-zinc-600 max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
          Explore a collection where art and design merge to shape what's next. This gallery isn't just about visuals.
        </p>
      </div>

      <div className="home-mobile-showcase mt-6 w-full flex flex-col items-center pb-2 md:hidden">
        <div
          className="home-mobile-arc flex w-full max-w-[24rem] items-center justify-center gap-3 px-0"
          style={{ perspective: '900px', transformStyle: 'preserve-3d' }}
        >
          {homeCards.slice(0, 3).map((card, idx) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectWork?.(getProjectForCard(card))}
              aria-label={`View details for ${card.title}`}
              className="home-mobile-card w-[27vw] max-w-[6.5rem] min-w-0 flex-shrink-0 bg-transparent p-0 text-left will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0038ff]"
              style={{ transform: mobileArcTransforms[idx] }}
            >
              <img
                src={card.image}
                alt={card.title}
                className="block aspect-[4/5] w-full select-none rounded-[2px] object-contain shadow-[0_12px_20px_-12px_rgba(0,0,0,0.3)]"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
              />
            </button>
          ))}
        </div>
        <p className="mt-4 text-center font-mono text-[9px] uppercase tracking-[0.18em] text-zinc-500">
          Click a design to view
        </p>
      </div>

      <div
        id="homegallery"
        className="home-gallery-wrapper hidden w-full mt-10 md:mt-16 overflow-hidden py-8 items-center justify-center md:flex"
      >
        <div
          className="home-gallery-arc mx-auto flex w-full max-w-[1400px] items-center justify-center gap-2 sm:gap-3 md:gap-4 px-1"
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
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
