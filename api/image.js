import sharp from "sharp";

const PINTEREST_HOST = "i.pinimg.com";
const MAX_IMAGE_BYTES = 15 * 1024 * 1024;

function sendError(res, status, message) {
  return res.status(status).json({ error: message });
}

function parseBoundedInteger(value, fallback, min, max) {
  if (value === undefined) return fallback;
  if (typeof value !== "string" || !/^\d+$/.test(value)) return null;

  const parsed = Number(value);
  return parsed >= min && parsed <= max ? parsed : null;
}

async function readImageBuffer(response) {
  const contentLength = Number(response.headers.get("content-length"));
  if (Number.isFinite(contentLength) && contentLength > MAX_IMAGE_BYTES) {
    throw new Error("Image source size is invalid");
  }

  const reader = response.body?.getReader();
  if (!reader) {
    throw new Error("Image source returned an empty response");
  }

  const chunks = [];
  let totalLength = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    totalLength += value.byteLength;
    if (totalLength > MAX_IMAGE_BYTES) {
      await reader.cancel();
      throw new Error("Image source size is invalid");
    }
    chunks.push(Buffer.from(value));
  }

  return Buffer.concat(chunks, totalLength);
}

export default async function handler(req, res) {
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return sendError(res, 405, "Method not allowed");
  }

  const rawUrl = req.query.url;
  if (typeof rawUrl !== "string" || rawUrl.length > 2048) {
    return sendError(res, 400, "A valid image URL is required");
  }

  let imageUrl;
  try {
    imageUrl = new URL(rawUrl);
  } catch {
    return sendError(res, 400, "A valid image URL is required");
  }

  if (
    imageUrl.protocol !== "https:" ||
    imageUrl.hostname !== PINTEREST_HOST ||
    imageUrl.port ||
    imageUrl.username ||
    imageUrl.password
  ) {
    return sendError(res, 400, "Image host is not allowed");
  }

  const width = parseBoundedInteger(req.query.w, 1200, 64, 2000);
  const quality = parseBoundedInteger(req.query.q, 82, 50, 95);
  if (width === null || quality === null) {
    return sendError(res, 400, "Image width or quality is out of range");
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(imageUrl, {
      signal: controller.signal,
      redirect: "error",
      headers: { Accept: "image/avif,image/webp,image/*" },
    });

    if (!response.ok) {
      return sendError(res, 502, `Image source returned status ${response.status}`);
    }

    const contentType = response.headers.get("content-type") || "";
    if (!contentType.startsWith("image/")) {
      return sendError(res, 502, "Image source returned an unsupported format");
    }

    const buffer = await readImageBuffer(response);
    if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
      return sendError(res, 502, "Image source size is invalid");
    }

    const metadata = await sharp(buffer, {
      limitInputPixels: 40_000_000,
    }).metadata();
    if (!metadata.width || !metadata.height || !metadata.format) {
      return sendError(res, 502, "Image dimensions could not be read");
    }

    let output = buffer;
    if (metadata.format !== "webp" || metadata.width > width) {
      output = await sharp(buffer, {
        limitInputPixels: 40_000_000,
      })
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality, alphaQuality: 90 })
        .toBuffer();
    }

    res.setHeader("Content-Type", "image/webp");
    res.setHeader(
      "Cache-Control",
      "public, max-age=86400, s-maxage=31536000, stale-while-revalidate=604800",
    );
    res.setHeader("X-Content-Type-Options", "nosniff");
    return res.status(200).send(output);
  } catch (error) {
    if (error.name === "AbortError") {
      return sendError(res, 504, "Image source timed out");
    }

    console.error("Failed to optimize Pinterest image:", error);
    return sendError(res, 502, "Unable to optimize image");
  } finally {
    clearTimeout(timeout);
  }
}
