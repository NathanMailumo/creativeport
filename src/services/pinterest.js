import { workProjects } from "../contents";

// Fetches curated pins from our serverless function (/api/pins).
// Falls back to the local workProjects array in contents.js if the API
// isn't available (for example, during plain `npm run dev` or while offline).
export async function fetchPinterestProjects() {
  try {
    const response = await fetch("/api/pins");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (Array.isArray(data?.projects) && data.projects.length > 0) {
      return data.projects;
    }

    return workProjects;
  } catch (error) {
    console.info("Using local workProjects fallback:", error.message);
    return workProjects;
  }
}
