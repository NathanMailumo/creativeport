import { useState } from "react";
import { getOptimizedImageUrl } from "./workArtwork";

const frameSources = {
  portrait: "/ornate-gold-frame.svg",
  square: "/ornate-gold-frame-square.svg",
  landscape: "/ornate-gold-frame-landscape.svg",
};

const ArtworkFrame = ({
  image,
  fallbackImage,
  alt = "",
  orientation = "portrait",
  onLoad,
  loading = "lazy",
  fetchPriority = "auto",
  width = 640,
  quality = 82,
  className = "",
  style,
}) => {
  const optimizedImage = getOptimizedImageUrl(image, width, quality);
  const [fallbackFor, setFallbackFor] = useState(null);
  const useFallback = fallbackFor === optimizedImage;

  return (
    <span className={`museum-frame ${className}`.trim()} style={style}>
      <span className="museum-frame__mat">
        <img
          className="museum-frame__image"
          src={useFallback ? fallbackImage : optimizedImage}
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
          onError={() => {
            if (fallbackImage && fallbackImage !== image && !useFallback) {
              setFallbackFor(optimizedImage);
            }
          }}
        />
      </span>
      <img
        className="museum-frame__ornament"
        src={frameSources[orientation]}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
      />
    </span>
  );
};

export default ArtworkFrame;
