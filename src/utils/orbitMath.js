// Pure 3D circular-base math helpers for the orbital poster carousel.
// Cards sit upright along a circular turntable viewed from slightly above:
// - Forefront card (angle = 0) is largest, lowest, and centered at full opacity.
// - Further cards sit higher on the ellipse, angled tangentially, and shrink with depth.

export function wrapIndex(index, count) {
  if (count <= 0) return 0;
  return ((index % count) + count) % count;
}

export function wrapOffset(offset, count) {
  if (count <= 0) return 0;
  const half = count / 2;
  let delta = ((offset % count) + count) % count;
  if (delta > half) delta -= count;
  return delta;
}

export function getShortestDelta(fromPhase, targetIndex, count) {
  return wrapOffset(targetIndex - fromPhase, count);
}

/**
 * Computes GPU-composited 3D circular-base transform values for an item.
 */
export function getOrbitTransform(index, phase, count, rx, ry, compact = false) {
  const delta = wrapOffset(index - phase, count);
  const angle = (delta / Math.max(count, 1)) * Math.PI * 2;

  const sinA = Math.sin(angle);
  const cosA = Math.cos(angle);
  const depth = (cosA + 1) / 2; // 1 at exact forefront, 0 at farthest back

  // Smaller base/peak scale and shallower z-push on mobile so posters don't tower
  const baseScale = compact ? 0.48 : 0.62;
  const scaleSpan = compact ? 0.34 : 0.44;
  const zDepth = compact ? 64 : 110;
  
  
  // Pure 3D perspective depth: incremental growth toward the forefront
const scale = baseScale + Math.pow(depth, 1.1) * scaleSpan;
  // Tangent rotation along the circular base (right edge recedes on right side)
const rotateY = sinA * (compact ? 22 : 28);
  // Strict front-to-back layering
const zIndex = Math.round(10 + depth * 90);

  return {
    x: sinA * rx,
    y: cosA * ry,
    z: cosA * zDepth,
    scale,
    opacity: 1,
    zIndex,
    rotateY,
    rotateZ: 0,
  };
}
