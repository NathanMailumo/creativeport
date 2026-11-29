import React from 'react';
import { workProjects } from '../contents';

const WorkOrbit = () => {
  const stepX = 76; // horizontal offset per card
  const stepY = 52; // vertical offset per card

  const totalWidth = 280 + (workProjects.length - 1) * stepX + 60;
  const totalHeight = 400 + (workProjects.length - 1) * stepY + 60;

  return (
    <section
      id="work"
      className="work-orbit-section w-full min-h-screen py-20 px-6 sm:px-12 md:px-16 flex flex-col justify-between overflow-hidden"
    >
      {/* Top Header Row */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6">
        <div className="flex items-center gap-6 text-xs font-mono tracking-widest text-zinc-700 uppercase">
          <span>01 / INDEX</span>
          <span className="text-zinc-500">SELECTED PRACTICE</span>
        </div>
        <p className="text-xs font-mono text-zinc-600 max-w-xs leading-relaxed text-left sm:text-right">
          A collection of visual identities, digital artifacts and self-initiated investigations.
        </p>
      </div>

      {/* Main Title */}
      <div className="mt-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <h2 className="text-6xl sm:text-8xl md:text-9xl font-serif uppercase tracking-tight text-zinc-950 leading-[0.88]">
          WORK, IN
          <br />
          <span className="italic font-normal">ORBIT.</span>
        </h2>
        <span className="text-xs font-mono uppercase tracking-widest text-zinc-600 self-start md:self-end pb-2">
          SURFACE VIEW ↗
        </span>
      </div>

      {/* Diagonal Cascading Isometric Stack (Image 2) */}
      <div className="orbit-track-wrapper w-full py-16 flex items-center justify-center overflow-x-auto overflow-y-visible">
        <div
          className="orbit-track relative my-8"
          style={{
            width: `${totalWidth}px`,
            height: `${totalHeight}px`,
            minWidth: '820px',
          }}
        >
          <div className="orbit-stack absolute bottom-6 left-6 w-full h-full">
            {workProjects.map((project, index) => {
              const translateX = index * stepX;
              const translateY = -index * stepY;
              const zIndex = workProjects.length - index;

              return (
                <div
                  key={project.id}
                  data-index={index}
                  data-id={project.id}
                  className="unfold-card orbit-card absolute rounded-[3px] overflow-hidden bg-neutral-900 border border-white/20 select-none group"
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

                  {/* Clean info overlay on hover */}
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

      {/* Bottom info note */}
      <div className="flex items-center justify-between text-xs font-mono text-zinc-500 pt-6">
        <span>[ 09 SELECTED ARTIFACTS ]</span>
        <span>PREPARED FOR GSAP SCROLL ANIMATION</span>
      </div>
    </section>
  );
};

export default WorkOrbit;
