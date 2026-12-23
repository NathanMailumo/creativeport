export function getArtworkProfile(dimensions) {
  if (!dimensions?.width || !dimensions?.height) {
    return { orientation: "portrait", compact: false, aspectRatio: 320 / 410 };
  }

  const aspectRatio = dimensions.width / dimensions.height;
  const orientation =
    aspectRatio < 0.88
      ? "portrait"
      : aspectRatio > 1.12
        ? "landscape"
        : "square";

  return {
    orientation,
    compact: Math.max(dimensions.width, dimensions.height) < 640,
    aspectRatio,
  };
}

export function getOptimizedImageUrl(image, width, quality = 82) {
  if (!image) return image;

  try {
    const source = new URL(image, window.location.origin);
    if (source.hostname !== "i.pinimg.com" || source.protocol !== "https:") {
      return image;
    }

    const params = new URLSearchParams({
      url: source.href,
      w: String(width),
      q: String(quality),
    });
    return `/api/image?${params.toString()}`;
  } catch {
    return image;
  }
}
