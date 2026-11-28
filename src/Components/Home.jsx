import React from 'react';
import { homeCards } from '../contents';

const Home = () => {
  return (
    <section
      id="home"
      className="home-section w-full min-h-screen pt-28 pb-16 px-4 sm:px-8 md:px-12 flex flex-col items-center justify-between"
    >

      {/* Main Title */}
      <h1 className="home-title text-center text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-black uppercase tracking-tight text-zinc-950 leading-[0.92]">
        Welcome To My
        <br />
        Gallery
      </h1>

      {/* Subtitle */}
      <p className="home-desc text-center text-xs sm:text-sm md:text-base font-normal text-zinc-500 max-w-xl mx-auto mt-4 sm:mt-5 leading-relaxed">
        Explore a collection where art and design merge to shape what's next. This gallery isn't just about visuals.
      </p>


      {/* Cylindrical 3D Curved Gallery - Seamlessly part of the page */}
      <div className="home-gallery-wrapper w-full mt-10 md:mt-16 overflow-hidden py-4">
        <div
          className="home-gallery-arc flex items-center justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-5"
          style={{ perspective: '1200px', transformStyle: 'preserve-3d' }}
        >
          {homeCards.map((card, idx) => (
            <div
              key={card.id}
              data-index={idx}
              className={`gallery-card relative flex-shrink-0 rounded-2xl md:rounded-3xl overflow-hidden shadow-lg bg-zinc-200 ${card.sizeClass}`}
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
              {/* Subtle sheen highlight */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Home;
