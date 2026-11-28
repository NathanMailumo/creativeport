import React from 'react';

const unfoldProjects = [
  {
    id: 1,
    title: 'Glassy Distortion',
    category: 'Visual Identity',
    image: '/posters/glassy/glassy.jpg',
  },
  {
    id: 2,
    title: 'Obscure Botanical',
    category: 'Poster Design',
    image: '/posters/obscure/obscure.jpg',
  },
  {
    id: 3,
    title: 'Wilter Essence',
    category: 'Packaging & Print',
    image: '/posters/wilter/Artboard 1.jpg',
  },
  {
    id: 4,
    title: 'Cyano Discharge',
    category: 'Experimental 3D',
    image: '/posters/cyano/Artboard 1.jpg',
  },
  {
    id: 5,
    title: 'Three Colours Green',
    category: 'Motion & Print',
    image: '/posters/threecolours/tc2.jpg',
  },
  {
    id: 6,
    title: 'Three Colours Blue',
    category: 'Editorial Layout',
    image: '/posters/threecolours/tc1.jpg',
  },
  {
    id: 7,
    title: 'Three Colours Red',
    category: 'Brand Campaign',
    image: '/posters/threecolours/tc3.jpg',
  },
  {
    id: 8,
    title: 'Cyano Pulse',
    category: 'Creative Direction',
    image: '/posters/cyano/Artboard 2.jpg',
  },
  {
    id: 9,
    title: 'Warning Protocol',
    category: 'Brutalism',
    image: '/posters/warning/warning.jpg',
  },
];

const Unfold = () => {
  // Step distances for the diagonal cascade (bottom-left to top-right)
  const stepX = 76; // px to the right per card
  const stepY = 52; // px upwards per card

  return (
    <section id="work" className="work-section w-full min-h-screen py-24 px-4 sm:px-8 bg-white overflow-hidden relative">
      {/* Section Header */}
      <div className="max-w-6xl mx-auto mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs uppercase tracking-widest font-semibold text-zinc-400">
            Selected Works
          </span>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-zinc-950 mt-2">
            Unfold Archive
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-zinc-500 max-w-md leading-relaxed">
          A cascading perspective of tactile poster art, exploring modern brutalism, kinetic typography, and surreal visual identities.
        </p>
      </div>

      {/* Isometric Cascading Canvas */}
      <div className="unfold-stage w-full max-w-7xl mx-auto relative flex items-center justify-center py-16 overflow-x-auto overflow-y-visible">
        <div
          className="unfold-container relative"
          style={{
            // Container width & height sized to contain the diagonal spread
            width: `${280 + (unfoldProjects.length - 1) * stepX + 60}px`,
            height: `${400 + (unfoldProjects.length - 1) * stepY + 60}px`,
            minWidth: '780px',
          }}
        >
          <div className="unfold-stack absolute bottom-8 left-8 w-full h-full">
            {unfoldProjects.map((project, index) => {
              // Diagonal translation from bottom-left (index 0) to top-right
              const translateX = index * stepX;
              const translateY = -index * stepY;
              // z-index descends so index 0 is on top in front
              const zIndex = unfoldProjects.length - index;

              return (
                <div
                  key={project.id}
                  data-index={index}
                  data-id={project.id}
                  className="unfold-card absolute rounded-[3px] overflow-hidden bg-neutral-900 border border-white/20 select-none group"
                  style={{
                    width: '270px',
                    height: '380px',
                    left: '0px',
                    bottom: '0px',
                    zIndex: zIndex,
                    transform: `translate3d(${translateX}px, ${translateY}px, 0px) skewY(12.5deg)`,
                    transformOrigin: 'bottom left',
                    boxShadow: '-14px 18px 36px rgba(0, 0, 0, 0.32), 0 0 0 1px rgba(255, 255, 255, 0.15)',
                    willChange: 'transform',
                  }}
                >
                  {/* Poster Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-center pointer-events-none"
                    loading="eager"
                  />

                  {/* Glassmorphic Sheen & Specular Lighting */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-black/40 via-transparent to-white/15 pointer-events-none" />

                  {/* Subtle rim border reflection */}
                  <div className="absolute inset-0 border border-white/25 rounded-[3px] pointer-events-none" />

                  {/* Clean info on hover (non-intrusive) */}
                  <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                    <span className="text-[10px] uppercase tracking-wider text-zinc-300 font-mono block">
                      {project.category}
                    </span>
                    <h3 className="text-sm font-bold text-white tracking-tight">
                      {project.title}
                    </h3>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Subtle bottom indicator */}
      <div className="max-w-6xl mx-auto mt-12 pt-6 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-400">
        <span>01 / 09 PROJECTS</span>
        <span>PREPARED FOR GSAP SCROLLTRIGGER</span>
      </div>
    </section>
  );
};

export default Unfold;
