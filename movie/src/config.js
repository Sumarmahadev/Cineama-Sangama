export const API_BASE = import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

export function mediaUrl(path) {
  if (!path) return undefined;
  return path.startsWith("http") ? path : `${API_BASE}${path}`;
}