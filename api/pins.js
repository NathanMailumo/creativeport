// Vercel Serverless Function: GET /api/pins
// Runs on the server (not in the browser), so it avoids CORS blocks
// and lets you keep config in environment variables.

// Small helper: grab text between <tag>...</tag> inside an RSS <item>
function extractTag(xml, tagName) {
  const match = xml.match(
    new RegExp(`<${tagName}(?:\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, "i"),
  );
  if (!match) return "";
  return match[1].replace(/^<!\[CDATA\[([\s\S]*?)\]\]>$/, "$1").trim();
}

// Small helper: decode common HTML entities from RSS text
function decodeHtml(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ");
}

// Small helper: turn Pinterest RSS XML into objects matching workProjects
function parsePinterestRss(xml) {
  const items = xml.match(/<item>[\s\S]*?<\/item>/gi) || [];

  return items
    .map((itemXml, index) => {
      const rawTitle = decodeHtml(extractTag(itemXml, "title"));
      const rawDescHtml = decodeHtml(extractTag(itemXml, "description"));
      const link = extractTag(itemXml, "link");
      const guid = extractTag(itemXml, "guid") || link || `pin-${index + 1}`;

      // Pull the image URL from the <img src="..."> inside <description>
      const imgMatch = rawDescHtml.match(/<img[^>]+src="([^"]+)"/i);
      const rawImage = imgMatch ? imgMatch[1] : "";
      if (!rawImage) return null;

      // Prefer the original Pinterest asset; the image endpoint scales it per use.
      const image = rawImage.replace(/\/(?:\d+x|originals)\//, "/originals/");

      // Strip HTML tags so the description is plain readable text
      const cleanDescription = rawDescHtml
        .replace(/<[^>]+>/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      return {
        id: guid,
        title: rawTitle || `Design ${index + 1}`,
        category: "Poster",
        image,
        imageFallback: rawImage,
        description:
          cleanDescription || "Selected work fetched directly from Pinterest.",
        link,
      };
    })
    .filter(Boolean);
}

export default async function handler(req, res) {
  // Only allow GET requests
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Configure these in Vercel Project Settings -> Environment Variables
  // (or change the defaults below to match your public board URL)
  const username = process.env.PINTEREST_USERNAME;
  const board = process.env.PINTEREST_BOARD || "portfolio";
  const rssUrl = `https://www.pinterest.com/${username}/${board}.rss`;

  try {
    const response = await fetch(rssUrl, {
      headers: {
        "User-Agent": "creativeport-portfolio-fetcher/1.0",
      },
    });

    if (!response.ok) {
      return res.status(502).json({
        error: `Pinterest RSS returned status ${response.status}`,
      });
    }

    const xml = await response.text();
    const projects = parsePinterestRss(xml);

    // Cache on Vercel's edge for 5 minutes (serve stale up to 10 min)
    res.setHeader(
      "Cache-Control",
      "s-maxage=300, stale-while-revalidate=600",
    );

    return res.status(200).json({ projects });
  } catch (error) {
    console.error("Failed to fetch Pinterest feed:", error);
    return res.status(500).json({ error: "Unable to fetch Pinterest pins" });
  }
}
