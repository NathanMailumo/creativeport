import { useEffect, useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const FrameOrnament = ({ className }) => (
  <svg
    viewBox="0 0 48 48"
    aria-hidden="true"
    className={className}
    fill="none"
  >
    <path
      d="M24 2c-2.5 9.5-7.5 15-19 18.5C16.5 24 21.5 29 24 46c2.5-17 7.5-22 19-25.5C31.5 17 26.5 11.5 24 2Z"
      fill="#D7B66D"
      stroke="#725324"
      strokeWidth="1.5"
    />
    <path
      d="M24 8v32M8 24h32M13 13l22 22M35 13 13 35"
      stroke="#755927"
      strokeWidth="1.5"
    />
    <circle cx="24" cy="24" r="4" fill="#F0D99A" stroke="#755927" />
  </svg>
);

const Work = ({ project, onClose }) => {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useGSAP(
    () => {
      const backdrop = modalRef.current?.querySelector(".work-modal-backdrop");
      const panel = modalRef.current?.querySelector(".work-modal-panel");
      if (!backdrop || !panel) return;

      const introTl = gsap.timeline();
      introTl
        .fromTo(
          backdrop,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.25, ease: "power1.out" },
        )
        .fromTo(
          panel,
          { autoAlpha: 0, y: 28, scale: 0.97 },
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.4,
            ease: "power3.out",
          },
          "-=0.1",
        )
        .fromTo(
          ".work-modal-content > *",
          { autoAlpha: 0, y: 12 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.3,
            stagger: 0.07,
            ease: "power2.out",
          },
          "-=0.18",
        );

      return () => introTl.kill();
    },
    { scope: modalRef },
  );

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onMouseDown={closeOnBackdrop}
    >
      <div
        className="work-modal-backdrop absolute inset-0 bg-black/65 backdrop-blur-sm"
        aria-hidden="true"
      />
      <div className="work-modal-panel relative z-10 max-h-[calc(100dvh-2rem)] w-full max-w-7xl overflow-y-auto border border-zinc-900/10 bg-[#eae8e3] text-zinc-950 shadow-2xl">
        <header className="flex items-center justify-between gap-6 border-b border-zinc-400/50 px-5 py-4 sm:px-8">
          <p className="min-w-0 truncate text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 sm:text-xs">
            Archive <span className="px-2 text-zinc-400">/</span> Selected
            work <span className="px-2 text-zinc-400">/</span> {project.title}
          </p>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-400/70 text-xl transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0038ff]"
          >
            &times;
          </button>
        </header>

        <div className="grid md:grid-cols-[1.08fr_0.92fr]">
          <div className="flex items-center justify-center bg-[#dedcd7] p-5 sm:p-8 md:p-10">
            <div
              className="relative aspect-[4/5] max-w-[560px]"
              style={{ width: "min(100%, 52vh)", maxHeight: "65vh" }}
            >
              <div className="absolute inset-[3%] bg-gradient-to-br from-[#f4e3ac] via-[#987034] to-[#d6b66e] p-[2.5%] shadow-[0_24px_70px_rgba(24,24,27,0.28)]">
                <div className="relative h-full w-full border border-[#fff0c2] p-[2.5%] shadow-[inset_0_0_0_2px_rgba(91,64,27,0.55)]">
                  <div className="h-full w-full bg-[#d9c99f] p-[3%]">
                    <div className="h-full w-full border border-zinc-950/20 bg-[#f7f6f2] p-[2%]">
                      <div className="h-full w-full border border-zinc-950/15 bg-zinc-950 p-[2%]">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="h-full w-full object-contain"
                          decoding="async"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <FrameOrnament className="absolute left-[1%] top-[1%] h-[12%] w-[12%]" />
                <FrameOrnament className="absolute right-[1%] top-[1%] h-[12%] w-[12%] rotate-90" />
                <FrameOrnament className="absolute bottom-[1%] left-[1%] h-[12%] w-[12%] -rotate-90" />
                <FrameOrnament className="absolute bottom-[1%] right-[1%] h-[12%] w-[12%] rotate-180" />
              </div>
            </div>
          </div>

          <div className="work-modal-content flex flex-col justify-center px-6 py-8 sm:px-10 sm:py-12 md:px-12 lg:px-16">
            <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 sm:text-xs">
              Project {String(project.id).padStart(2, "0")}
              <span className="px-3 text-zinc-400">/</span>
              {project.category}
            </p>
            <h2
              id="work-modal-title"
              className="mt-5 max-w-lg font-serif text-4xl uppercase leading-[0.92] tracking-tight sm:text-5xl lg:text-7xl"
            >
              {project.title}
            </h2>
            <div className="mt-8 h-px w-16 bg-[#0038ff]" />
            <p className="mt-6 max-w-md text-sm leading-relaxed text-zinc-700 sm:text-base">
              {project.description}
            </p>
            <dl className="mt-10 grid max-w-md grid-cols-2 gap-6 border-t border-zinc-400/60 pt-5">
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                  Discipline
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-wide text-zinc-800">
                  Visual design
                </dd>
              </div>
              <div>
                <dt className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                  Collection
                </dt>
                <dd className="mt-2 text-xs uppercase tracking-wide text-zinc-800">
                  Selected works
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
