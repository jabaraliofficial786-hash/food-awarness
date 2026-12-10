// Shared inline placeholder shown only if an uploaded/custom image fails to load
export const IMAGE_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(`
    <svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#dcfce7"/>
          <stop offset="100%" stop-color="#f0fdf4"/>
        </linearGradient>
      </defs>
      <rect width="600" height="400" fill="url(#g)"/>
      <circle cx="300" cy="180" r="56" fill="#bbf7d0"/>
      <text x="300" y="188" font-size="52" text-anchor="middle" dominant-baseline="middle">🥗</text>
      <text x="300" y="262" font-size="18" font-family="Segoe UI, sans-serif" font-weight="600" fill="#136b39" text-anchor="middle">Food Awareness</text>
    </svg>
  `);

const BACKEND_ORIGIN =
  import.meta.env.VITE_SOCKET_URL ||
  (import.meta.env.VITE_API_URL ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "") : "http://localhost:5000");

// Prefix relative backend upload paths (e.g. /uploads/foods/...) with the backend origin.
// Local static assets under /images/... resolve directly from the frontend public folder.
export const resolveImageUrl = (src) => {
  if (!src) return IMAGE_FALLBACK;
  if (src.startsWith("/uploads/")) return `${BACKEND_ORIGIN}${src}`;
  return src;
};

// Attach to any <img>: onError={handleImageError}
export const handleImageError = (e) => {
  e.currentTarget.onerror = null; // prevent infinite loop if the fallback itself fails
  e.currentTarget.src = IMAGE_FALLBACK;
};
