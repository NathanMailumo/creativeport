import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import {
  getOrbitTransform,
  getShortestDelta,
  wrapIndex,
} from '../utils/orbitMath';

const DRAG_THRESHOLD_PX = 8;

const OrbitalCarousel = ({
  items = [],
  onSelectActive,
  autoplay = true,
  autoplayInterval = 2000,
  className = '',
}) => {
  const count = items.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const ctxRef = useRef(null);
  const tweenRef = useRef(null);
  const phaseRef = useRef({ value: 0 });
  const radiusRef = useRef({ rx: 320, ry: 130 });
  const dragRef = useRef({
    active: false,
    moved: false,
    startX: 0,
    startPhase: 0,
  });

  const applyPositions = useCallback(() => {
    const { rx, ry } = radiusRef.current;
    const phase = phaseRef.current.value;

    for (let i = 0; i < count; i++) {
      const el = cardRefs.current[i];
      if (!el) continue;

      const t = getOrbitTransform(i, phase, count, rx, ry);
      gsap.set(el, {
        x: t.x,
        y: t.y,
        z: t.z,
        scale: t.scale,
        opacity: t.opacity,
        rotationY: t.rotateY,
        rotationZ: t.rotateZ,
        zIndex: t.zIndex,
      });
    }
  }, [count]);

  const rotateTo = useCallback(
    (targetIndex, { immediate = false } = {}) => {
      if (count <= 0) return;
      const normalized = wrapIndex(targetIndex, count);
      const delta = getShortestDelta(phaseRef.current.value, normalized, count);
      const endValue = phaseRef.current.value + delta;

      setActiveIndex(normalized);
      tweenRef.current?.kill();

      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (immediate || prefersReducedMotion || Math.abs(delta) < 0.0001) {
        phaseRef.current.value = endValue;
        applyPositions();
        return;
      }

      const animate = () => {
        tweenRef.current = gsap.to(phaseRef.current, {
          value: endValue,
          duration: 0.5,
          ease: 'power3.out',
          onUpdate: applyPositions,
          onComplete: () => {
            phaseRef.current.value = wrapIndex(phaseRef.current.value, count);
          },
        });
      };

      if (ctxRef.current) {
        ctxRef.current.add(animate);
      } else {
        animate();
      }
    },
    [applyPositions, count],
  );

  const step = useCallback(
    (direction) => {
      rotateTo(activeIndex + direction);
    },
    [activeIndex, rotateTo],
  );

  // Measure stage & keep GSAP context with full cleanup
  useEffect(() => {
    const root = rootRef.current;
    const stage = stageRef.current;
    if (!root || !stage || count === 0) return;

    const updateRadii = () => {
      const w = stage.clientWidth || 340;
      const h = stage.clientHeight || 340;
      const isCompact = w < 640;
      radiusRef.current = {
        rx: Math.min(w * (isCompact ? 0.37 : 0.4), 440),
        ry: Math.min(h * (isCompact ? 0.2 : 0.22), 118),
      };
      applyPositions();
    };

    const ctx = gsap.context(() => {
      updateRadii();
    }, root);
    ctxRef.current = ctx;

    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(updateRadii)
        : null;
    observer?.observe(stage);

    return () => {
      observer?.disconnect();
      tweenRef.current?.kill();
      ctx.revert();
      ctxRef.current = null;
    };
  }, [applyPositions, count]);

  // Automatic circular rotation (pauses on hover/focus/drag or reduced motion)
  useEffect(() => {
    if (!autoplay || isPaused || count <= 1) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      if (!dragRef.current.active) {
        rotateTo(Math.round(phaseRef.current.value) + 1);
      }
    }, autoplayInterval);

    return () => window.clearInterval(timer);
  }, [autoplay, autoplayInterval, isPaused, count, rotateTo]);

  // Lightweight drag / swipe support
  const handlePointerDown = (e) => {
    if (count <= 1) return;
    tweenRef.current?.kill();
    setIsPaused(true);
    dragRef.current = {
      active: true,
      moved: false,
      startX: e.clientX,
      startPhase: phaseRef.current.value,
    };
  };

  const handlePointerMove = (e) => {
    const drag = dragRef.current;
    if (!drag.active) return;

    const dx = e.clientX - drag.startX;
    if (Math.abs(dx) > DRAG_THRESHOLD_PX) {
      drag.moved = true;
    }

    const dragScale = Math.max(radiusRef.current.rx * 0.9, 140);
    phaseRef.current.value = drag.startPhase - dx / dragScale;
    applyPositions();
  };

  const handlePointerUp = () => {
    const drag = dragRef.current;
    if (!drag.active) return;

    drag.active = false;
    setIsPaused(false);
    if (drag.moved) {
      rotateTo(Math.round(phaseRef.current.value));
      setTimeout(() => {
        dragRef.current.moved = false;
      }, 0);
    }
  };

  const handleCardClick = (item, idx) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      return;
    }
    if (idx === activeIndex) {
      onSelectActive?.(item);
    } else {
      rotateTo(idx);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      step(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      step(-1);
    }
  };

  if (count === 0) return null;

  const activeItem = items[wrapIndex(activeIndex, count)];

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured gallery designs"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className={`orbital-carousel flex w-full flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0038ff]/50 rounded-3xl ${className}`}
    >
      {/* 3D Circular-Base Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="relative flex w-full max-w-[1220px] items-center justify-center touch-pan-y select-none cursor-grab active:cursor-grabbing"
        style={{
          height: 'clamp(390px, 50vw, 570px)',
          perspective: '1100px',
          transformStyle: 'preserve-3d',
        }}
      >
        {items.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.id ?? idx}
              type="button"
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              onClick={() => handleCardClick(item, idx)}
              aria-label={
                isActive
                  ? `Open ${item.title}`
                  : `Focus ${item.title}`
              }
              aria-pressed={isActive}
              className="orbital-card absolute aspect-[4/5] w-[clamp(152px,19vw,248px)] overflow-hidden rounded-2xl md:rounded-3xl bg-zinc-200 shadow-[0_20px_50px_-10px_rgba(0,0,0,0.22)] will-change-transform focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0038ff]"
              style={{
                transformStyle: 'preserve-3d',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                draggable={false}
                className="pointer-events-none h-full w-full select-none object-cover object-center"
                loading={idx === 0 ? 'eager' : 'lazy'}
                decoding="async"
                fetchPriority={idx === 0 ? 'high' : 'auto'}
              />
            </button>
          );
        })}
      </div>

      {/* Minimal Stepped Controls + Active Caption */}
      <div className="relative z-20 mt-8 sm:mt-12 flex items-center justify-center gap-5 sm:gap-7">
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous design"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-950/25 font-mono text-sm text-zinc-950 transition-colors hover:border-[#0038ff] hover:bg-[#0038ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038ff] cursor-pointer"
        >
          ←
        </button>

        <div className="min-w-[150px] text-center sm:min-w-[190px]">
          {/* <p className="font-serif text-lg leading-tight text-zinc-950 sm:text-xl">
            {activeItem?.title}
          </p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
            {String(activeIndex + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
            {activeItem?.category ? ` · ${activeItem.category}` : ''}
          </p> */}
        </div>

        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next design"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-950/25 font-mono text-sm text-zinc-950 transition-colors hover:border-[#0038ff] hover:bg-[#0038ff] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038ff] cursor-pointer"
        >
          →
        </button>
      </div>
    </div>
  );
};

export default OrbitalCarousel;
