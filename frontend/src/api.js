const API_BASE = (
  import.meta.env.VITE_API_URL || "https://chatgpt-clone-5tkx.onrender.com"
).replace(/\/$/, "");

export async function apiFetch(path, options = {}) {
  const cleanBase = API_BASE;
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  const res = await fetch(`${cleanBase}${cleanPath}`, options);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
}

// this is the final commit
