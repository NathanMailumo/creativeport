import React from 'react';

const UnfoldCover = ({ isUnfolded, onUnfold }) => {
  return (
    <div
      id="unfold-cover"
      data-unfolded={isUnfolded}
      onClick={onUnfold}
      className={`unfold-screen fixed inset-0 z-50 flex flex-col justify-between p-8 sm:p-12 md:p-16 bg-[#0c0c0e] text-white cursor-pointer select-none transition-all duration-700 ease-in-out ${
        isUnfolded ? 'opacity-0 pointer-events-none -translate-y-full' : 'opacity-100'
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
      <div className="unfold-header flex items-center justify-between w-full">
        <span className="text-xs sm:text-sm font-mono tracking-widest text-zinc-400 uppercase">
          PORTFOLIO / 2025
        </span>
        <span className="text-xs font-mono tracking-wider text-zinc-500 uppercase md:hidden">
          TAP TO ENTER
        </span>
      </div>

      {/* Main Large Title */}
      <div className="unfold-body my-auto max-w-5xl">
        <h1 className="unfold-title text-4xl sm:text-6xl md:text-8xl lg:text-[100px] font-black uppercase tracking-tight text-white leading-[0.92]">
          AN INDEPENDENT
          <br />
          VISUAL PRACTICE
        </h1>
      </div>

      {/* Bottom Footer Info */}
      <div className="unfold-footer flex items-center justify-between w-full pt-8">
        <p className="unfold-prompt text-xs sm:text-sm font-mono text-zinc-400 tracking-wider">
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
