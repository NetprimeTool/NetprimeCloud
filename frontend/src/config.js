// Base URL of the backend API.
//
// - Same-origin deployment (backend serves this built frontend, e.g. Render
//   single web service, or shared hosting via cPanel "Setup Node.js App"):
//   leave VITE_API_BASE_URL unset. API_BASE stays "" and every request goes
//   to a relative path (same host/port as the page itself).
//
// - Split deployment (frontend on Vercel/Netlify, backend elsewhere on
//   Render/Fly/Railway): set VITE_API_BASE_URL to the backend's full URL
//   at build time, e.g. in Vercel/Netlify's env settings:
//     VITE_API_BASE_URL=https://your-backend.onrender.com
//   Vite only exposes env vars prefixed with VITE_ to client code, and only
//   bakes them in at build time (not read at runtime), so this must be set
//   BEFORE running `npm run build` for that deployment.
export const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

// Prepend API_BASE to a relative API path (e.g. "/files/123/stream").
// With API_BASE empty (same-origin), this just returns the path unchanged.
export function apiUrl(path) {
  return `${API_BASE}${path}`;
}
