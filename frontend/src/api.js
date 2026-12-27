const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export async function apiFetch(path, options = {}) {
  const cleanBase = BASE_URL.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${cleanBase}${cleanPath}`, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}
