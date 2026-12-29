import { useEffect, useRef, useState } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { workProjects } from "../contents";
import ArtworkFrame from "./ArtworkFrame";
import { getArtworkProfile, getOptimizedImageUrl } from "./workArtwork";
import { fetchPinterestProjects } from "../services/pinterest";
import "./WorkOrbit.css";

gsap.registerPlugin(ScrollTrigger);

const FIRST_ARTWORK_DEPTH = 700;
const ARTWORK_SPACING = 430;
const NEAR_EXTENSION = 1200;
const SCROLL_DISTANCE_FACTOR = 0.82;

const WorkOrbit = ({ projects = workProjects, onSelectWork }) => {
  const sectionRef = useRef(null);
  const worldRef = useRef(null);
  const dimensionsFrameRef = useRef(null);
  const pendingDimensionsRef = useRef({});
  const [dimensionsByProject, setDimensionsByProject] = useState({});
  const [pinterestProjects, setPinterestProjects] = useState(null);
  const [sceneReady, setSceneReady] = useState(
    () => typeof IntersectionObserver === "undefined",
  );
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const galleryProjects = pinterestProjects ?? projects;
  const projectCount = Math.max(galleryProjects.length, 1);
  const lastArtworkDepth =
    FIRST_ARTWORK_DEPTH + (projectCount - 1) * ARTWORK_SPACING;
  const travelDistance = lastArtworkDepth + 420;
  const corridorDepth = travelDistance + 1250;
  const corridorLength = corridorDepth + NEAR_EXTENSION;
  const corridorCenter = NEAR_EXTENSION / 2 - corridorDepth / 2;
  const spotlightCount = Math.ceil(corridorDepth / 1100);

  const getProjectKey = (project, index) => {
    const projectId = project.id ?? project.link ?? `${project.title}-${index}`;
    return `${projectId}:${project.image}`;
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    let active = true;
    const loadProjects = () => {
      fetchPinterestProjects().then((loadedProjects) => {
        if (active) setPinterestProjects(loadedProjects);
      });
    };

    if (typeof IntersectionObserver === "undefined") {
      loadProjects();
      return () => {
        active = false;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        setSceneReady(true);
        loadProjects();
      },
      { rootMargin: "1000px 0px" },
    );
    observer.observe(section);

    return () => {
      active = false;
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePreference = (event) => {
      setPrefersReducedMotion(event.matches);
    };
    mediaQuery.addEventListener("change", updatePreference);
    return () => mediaQuery.removeEventListener("change", updatePreference);
  }, []);

  useEffect(
    () => () => {
      if (dimensionsFrameRef.current !== null) {
        window.cancelAnimationFrame(dimensionsFrameRef.current);
      }
    },
    [],
  );

  const recordDimensions = (key, dimensions) => {
    pendingDimensionsRef.current[key] = dimensions;
    if (dimensionsFrameRef.current !== null) return;

    dimensionsFrameRef.current = window.requestAnimationFrame(() => {
      dimensionsFrameRef.current = null;
      const updates = pendingDimensionsRef.current;
      pendingDimensionsRef.current = {};
      setDimensionsByProject((current) => {
        let changed = false;
        const next = { ...current };
        for (const [projectKey, imageDimensions] of Object.entries(updates)) {
          const existing = current[projectKey];
          if (
            existing?.width === imageDimensions.width &&
            existing?.height === imageDimensions.height
          ) {
            continue;
          }
          next[projectKey] = imageDimensions;
          changed = true;
        }
        return changed ? next : current;
      });
    });
  };

  const selectWork = (project, index) => {
    const dimensions = dimensionsByProject[getProjectKey(project, index)];
    onSelectWork?.({
      ...project,
      ...(dimensions && {
        imageWidth: dimensions.width,
        imageHeight: dimensions.height,
      }),
    });
  };

  const renderArtwork = (project, index, side) => {
    const depth = FIRST_ARTWORK_DEPTH + index * ARTWORK_SPACING;
    const verticalOffset = ((index % 3) - 1) * 18;
    const wallPosition =
      side === "left"
        ? depth + NEAR_EXTENSION
        : corridorDepth - depth;
    const projectKey = getProjectKey(project, index);
    const dimensions =
      dimensionsByProject[projectKey] ??
      (project.imageWidth && project.imageHeight
        ? { width: project.imageWidth, height: project.imageHeight }
        : undefined);
    const profile = getArtworkProfile(dimensions);
    const frameClass = `museum-frame--${profile.orientation}${
      profile.compact ? " museum-frame--compact" : ""
    }`;

    return (
      <button
        key={projectKey}
        type="button"
        className={`museum-artwork museum-artwork--${side} museum-artwork--${profile.orientation}${
          profile.compact ? " museum-artwork--compact" : ""
        }`}
        style={{
          left: `${wallPosition}px`,
          top: `calc(50% + ${-24 + verticalOffset}px)`,
          zIndex: projectCount - index,
        }}
        onClick={() => selectWork(project, index)}
        aria-label={`View details for ${project.title}`}
      >
        <ArtworkFrame
          image={project.image}
          fallbackImage={project.imageFallback}
          orientation={profile.orientation}
          onLoad={(imageDimensions) =>
            recordDimensions(projectKey, imageDimensions)
          }
          loading={index < 2 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "auto"}
          width={640}
          quality={80}
          className={frameClass}
          style={{ aspectRatio: profile.aspectRatio }}
        />
        <span className="museum-plaque">
          <span className="museum-plaque__title">{project.title}</span>
          <span className="museum-plaque__category">
            {project.category || "Selected work"}
          </span>
        </span>
      </button>
    );
  };

  const renderReducedArtwork = (project, index) => {
    const projectKey = getProjectKey(project, index);
    const dimensions =
      dimensionsByProject[projectKey] ??
      (project.imageWidth && project.imageHeight
        ? { width: project.imageWidth, height: project.imageHeight }
        : undefined);
    const profile = getArtworkProfile(dimensions);
    const frameClass = `museum-frame--${profile.orientation}${
      profile.compact ? " museum-frame--compact" : ""
    }`;

    return (
      <button
        key={projectKey}
        type="button"
        className={`museum-reduced__artwork museum-reduced__artwork--${profile.orientation}${
          profile.compact ? " museum-reduced__artwork--compact" : ""
        }`}
        onClick={() => selectWork(project, index)}
        aria-label={`View details for ${project.title}`}
      >
        <span
          className="museum-reduced__frame"
          style={{ aspectRatio: profile.aspectRatio }}
        >
          <ArtworkFrame
            image={project.image}
            fallbackImage={project.imageFallback}
            orientation={profile.orientation}
            onLoad={(imageDimensions) =>
              recordDimensions(projectKey, imageDimensions)
            }
            loading="lazy"
            width={640}
            quality={80}
            className={frameClass}
          />
        </span>
        <span className="museum-plaque__title">{project.title}</span>
        <span className="museum-plaque__category">
          {project.category || "Selected work"}
        </span>
      </button>
    );
  };

  useGSAP(
    () => {
      const section = sectionRef.current;
      const world = worldRef.current;

      if (!section || !world || !sceneReady || prefersReducedMotion) return;

      const preloadedImages = new Map();
      let lastPreloadWindow = -1;
      const preloadUpcoming = (cameraDepth) => {
        const firstIndex = Math.min(
          Math.max(
            0,
            Math.floor(
              Math.max(0, cameraDepth - FIRST_ARTWORK_DEPTH) /
                ARTWORK_SPACING,
            ),
          ),
          galleryProjects.length - 1,
        );
        if (firstIndex === lastPreloadWindow) return;
        lastPreloadWindow = firstIndex;

        for (
          let index = Math.max(0, firstIndex);
          index < Math.min(galleryProjects.length, firstIndex + 3);
          index += 1
        ) {
          const project = galleryProjects[index];
          const key = getProjectKey(project, index);
          if (preloadedImages.has(key)) continue;

          const image = new Image();
          image.decoding = "async";
          image.fetchPriority = index === firstIndex ? "high" : "low";
          image.src = getOptimizedImageUrl(project.image, 640, 80);
          preloadedImages.set(key, image);
        }
      };

      preloadUpcoming(0);
      gsap.set(world, { z: 0 });
      gsap.to(world, {
        z: travelDistance,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: `+=${travelDistance * SCROLL_DISTANCE_FACTOR}`,
          scrub: true,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            preloadUpcoming(self.progress * travelDistance);
          },
        },
      });
    },
    {
      scope: sectionRef,
      dependencies: [
        travelDistance,
        galleryProjects,
        prefersReducedMotion,
        sceneReady,
      ],
      revertOnUpdate: true,
    },
  );

  return (
    <section id="work" ref={sectionRef} className="museum-section">
      {!prefersReducedMotion && (
        <div className="museum-stage">
          {sceneReady && (
            <>
              <div className="museum-atmosphere" aria-hidden="true" />

              <div ref={worldRef} className="museum-world" aria-hidden="false">
                <div
                  className="museum-hall"
                  style={{
                    transform: `translate3d(0, 0, ${corridorCenter}px)`,
                  }}
                >
                  <div
                    className="museum-wall museum-wall--left"
                    style={{
                      width: corridorLength,
                      left: -corridorLength / 2,
                    }}
                  >
                    {galleryProjects.map(
                      (project, index) =>
                        index % 2 === 0 &&
                        renderArtwork(project, index, "left"),
                    )}
                  </div>
                  <div
                    className="museum-wall museum-wall--right"
                    style={{
                      width: corridorLength,
                      left: -corridorLength / 2,
                    }}
                  >
                    {galleryProjects.map(
                      (project, index) =>
                        index % 2 === 1 &&
                        renderArtwork(project, index, "right"),
                    )}
                  </div>
                  <div
                    className="museum-floor"
                    style={{
                      height: corridorLength,
                      top: -corridorLength / 2,
                    }}
                  />
                  <div
                    className="museum-ceiling"
                    style={{
                      height: corridorLength,
                      top: -corridorLength / 2,
                    }}
                  />
                </div>

                <div
                  className="museum-open-depth"
                  style={{
                    "--depth": `-${corridorDepth}px`,
                  }}
                  aria-hidden="true"
                />

                {Array.from({ length: spotlightCount }, (_, index) => {
                  const depth = 500 + index * 1100;
                  return (
                    <div
                      key={`light-${index}`}
                      className="museum-ceiling-light"
                      style={{
                        transform: `translate3d(-50%, 0, -${depth}px)`,
                      }}
                      aria-hidden="true"
                    >
                      <span />
                    </div>
                  );
                })}
              </div>
            </>
          )}

          <header className="museum-heading">
            <p className="museum-kicker">01 / THE EXHIBITION</p>
            <h2>
              WORK, <span>IN ORBIT.</span>
            </h2>
            <p className="museum-heading__description">
              A collection of visual identities, digital artifacts and
              self-initiated investigations.
            </p>
          </header>

          <div className="museum-instruction" aria-hidden="true">
            <span>SCROLL TO WALK</span>
            <span className="museum-instruction__line" />
            <span>{String(galleryProjects.length).padStart(2, "0")} WORKS</span>
          </div>
          <div className="museum-open-instruction" aria-hidden="true">
            <span>CLICK TO OPEN</span>
          </div>
        </div>
      )}

      {prefersReducedMotion && (
        <div className="museum-reduced">
          <header className="museum-reduced__heading">
            <p className="museum-kicker">01 / THE EXHIBITION</p>
            <h2>
              WORK, <span>IN ORBIT.</span>
            </h2>
            <p className="museum-heading__description">
              A collection of visual identities, digital artifacts and
              self-initiated investigations.
            </p>
          </header>
          <p className="museum-reduced__instruction">CLICK TO OPEN</p>
          <div className="museum-reduced__grid">
            {galleryProjects.map(renderReducedArtwork)}
          </div>
        </div>
      )}
    </section>
  );
};

export default WorkOrbit;
