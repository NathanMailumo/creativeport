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

export function getOptimizedImage(image) {
    return image ?? ""
}

