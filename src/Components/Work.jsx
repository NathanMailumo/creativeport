import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import Lenis from "lenis";
import ArtworkFrame from "./ArtworkFrame";
import { getArtworkProfile } from "./workArtwork";

const Work = ({ project, onClose }) => {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);
  const scrollWrapperRef = useRef(null);
  const scrollContentRef = useRef(null);
  const [dimensions, setDimensions] = useState(
    project.imageWidth && project.imageHeight
      ? { width: project.imageWidth, height: project.imageHeight }
      : undefined,
  );
  const profile = getArtworkProfile(dimensions);
  const projectNumber = /^\d+$/.test(String(project.id))
    ? String(project.id).padStart(2, "0")
    : null;
  const frameClasses = [
    `work-detail-frame--${profile.orientation}`,
    profile.compact && "work-detail-frame--compact",
  ]
    .filter(Boolean)
    .join(" ");
  const artworkFrameClasses = [
    `museum-frame--${profile.orientation}`,
    profile.compact && "museum-frame--compact",
  ]
    .filter(Boolean)
    .join(" ");

  useGSAP(
    () => {
      const backdrop = modalRef.current?.querySelector(".work-modal-backdrop");
      const panel = modalRef.current?.querySelector(".work-modal-panel");
      if (!backdrop || !panel) return;

      const introTl = gsap.timeline({
        onComplete: () => {
          gsap.set(panel, { clearProps: "willChange" });
        },
      });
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
    const previousHtmlOverflow = document.documentElement.style.overflow;

    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const wrapper = scrollWrapperRef.current;
    const content = scrollContentRef.current;
    const modalLenis =
      wrapper && content
        ? new Lenis({
            wrapper,
            content,
            autoRaf: true,
          })
        : null;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      modalLenis?.destroy();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const closeOnBackdrop = (event) => {
    if (event.target === event.currentTarget) onClose();
  };

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto overscroll-none p-3 sm:items-center sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="work-modal-title"
      onMouseDown={closeOnBackdrop}
    >
      <div
        className="work-modal-backdrop fixed inset-0 bg-black/65 backdrop-blur-sm"
        aria-hidden="true"
      />
      <div className="work-modal-panel relative z-10 my-auto flex max-h-[calc(100dvh-1.5rem)] w-full max-w-7xl min-w-0 flex-col overflow-hidden border border-zinc-900/10 bg-[#eae8e3] text-zinc-950 shadow-2xl [will-change:transform,opacity] sm:max-h-[calc(100dvh-4rem)]">
        <header className="flex shrink-0 items-center justify-between gap-6 border-b border-zinc-400/50 px-5 py-4 sm:px-8">
          <p className="min-w-0 truncate text-[10px] font-mono uppercase tracking-[0.18em] text-zinc-500 sm:text-xs">
            Archive <span className="px-2 text-zinc-400">/</span> Selected work{" "}
            <span className="px-2 text-zinc-400">/</span> {project.title}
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

        <div
          ref={scrollWrapperRef}
          data-lenis-prevent
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain touch-pan-y [-webkit-overflow-scrolling:touch]"
        >
          <div
            ref={scrollContentRef}
            className="grid min-w-0 md:grid-cols-[1.08fr_0.92fr]"
          >
            <div className="flex w-full min-w-0 items-center justify-center overflow-hidden bg-[#dedcd7] p-5 sm:p-8 md:p-10">
              <div
                className={`work-detail-frame ${frameClasses} max-w-full`}
                style={{
                  "--artwork-ratio": profile.aspectRatio,
                  aspectRatio: profile.aspectRatio,
                }}
              >
                <ArtworkFrame
                  image={project.image}
                  fallbackImage={project.imageFallback}
                  alt={project.title}
                  orientation={profile.orientation}
                  onLoad={(imageDimensions) => {
                    setDimensions((current) => {
                      if (
                        current?.width === imageDimensions.width &&
                        current?.height === imageDimensions.height
                      ) {
                        return current;
                      }
                      return imageDimensions;
                    });
                  }}
                  loading="eager"
                  width={1440}
                  quality={86}
                  className={artworkFrameClasses}
                />
              </div>
            </div>

            <div className="work-modal-content flex flex-col justify-center px-6 py-6 pb-10 sm:px-10 sm:py-12 md:px-12 lg:px-16">
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-zinc-500 sm:text-xs">
                {projectNumber ? `Project ${projectNumber}` : "Project"}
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
              <dl className="mt-6 grid max-w-md grid-cols-2 gap-6 border-t border-zinc-400/60 pt-5 pb-4 sm:mt-10">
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
                {project.link && (
                  <div className="col-span-2 min-w-0">
                    <dt className="text-[10px] font-mono uppercase tracking-[0.16em] text-zinc-500">
                      Source
                    </dt>
                    <dd className="mt-2 min-w-0">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`View ${project.title} on Pinterest`}
                        className="block text-xs text-zinc-800 underline decoration-zinc-400 underline-offset-2 hover:text-[#0038ff]"
                      >
                        View on Pinterest
                      </a>
                    </dd>
                  </div>
                )}
              </dl>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Work;
