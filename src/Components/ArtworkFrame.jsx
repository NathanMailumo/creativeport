import { getOptimizedImage } from "./workArtwork";

const frameSources = {
  portrait: "/ornate-gold-frame.svg",
  square: "/ornate-gold-frame-square.svg",
  landscape: "/ornate-gold-frame-landscape.svg",
};

const ArtworkFrame = ({
  image,
  alt = "",
  orientation = "portrait",
  width = 640,
  quality = 80,
  onLoad,
  loading = "lazy",
  fetchPriority = "auto",
  className = "",
  style,
}) => {

  const optimizedImage = getOptimizedImage(image, width, quality);
  // const useFallback = fallbackFor === optimizedImage;
  const frameSrc = frameSources[orientation] ?? frameSources.landscape ?? frameSources.portrait;

  return (
    <span className={`museum-frame ${className}`.trim()} style={style}>
      <span className="museum-frame__mat">
        <img
          className="museum-frame__image"
          src={optimizedImage}
          alt={alt}
          loading={loading}
          fetchPriority={fetchPriority}
          decoding="async"
          onLoad={(event) =>
            onLoad?.({
              width: event.currentTarget.naturalWidth,
              height: event.currentTarget.naturalHeight,
            })
          }
        />
      </span>
      <img
        className="museum-frame__ornament"
        src={frameSrc}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
};

export default ArtworkFrame;
