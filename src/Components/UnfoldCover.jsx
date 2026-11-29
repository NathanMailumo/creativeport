import React from 'react';

const UnfoldCover = ({ isUnfolded, onUnfold }) => {
  return (
    <div
      id="unfold-cover"
      data-unfolded={isUnfolded}
      onClick={onUnfold}
      className={`unfold-screen fixed inset-0 z-50 flex flex-col justify-between p-8 sm:p-12 md:p-16 bg-[#0c0c0e] text-white cursor-pointer select-none transition-all duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)] ${
        isUnfolded
          ? 'opacity-0 pointer-events-none -translate-y-full'
          : 'opacity-100 translate-y-0 pointer-events-auto'
      }`}
      style={{
        backgroundImage: `
          linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)
        `,
        backgroundSize: '100px 100px',
      }}
    >
      {/* Top Left Tag */}
      <div className="unfold-header flex items-center justify-between w-full font-mono">
        <span className="text-xs sm:text-sm tracking-widest text-zinc-400 uppercase">
          PORTFOLIO / 2025
        </span>
        <span className="text-xs tracking-wider text-zinc-500 uppercase md:hidden">
          TAP TO ENTER
        </span>
      </div>

      {/* Main Large Title in Instrument Serif */}
      <div className="unfold-body my-auto max-w-5xl">
        <h1 className="unfold-title text-5xl sm:text-7xl md:text-8xl lg:text-[112px] font-serif uppercase tracking-tight text-white leading-[0.9]">
          AN INDEPENDENT
          <br />
          <span className="italic font-normal">VISUAL PRACTICE</span>
        </h1>
      </div>

      {/* Bottom Footer Info */}
      <div className="unfold-footer flex items-center justify-between w-full pt-8 font-mono">
        <p className="unfold-prompt text-xs sm:text-sm text-zinc-400 tracking-wider">
          Click anywhere to unfold
        </p>
        <span className="unfold-arrow text-2xl sm:text-3xl text-zinc-400 transform hover:translate-x-1 hover:translate-y-1 transition-transform">
          &#x2198;
        </span>
      </div>
    </div>
  );
};

export default UnfoldCover;
