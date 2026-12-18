const API_BASE = import.meta.env.VITE_API_URL || "";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const contentType = response.headers.get("content-type") || "";
  const isJson = contentType.includes("application/json");
  const data = isJson ? await response.json() : await response.text();

  if (!response.ok) {
    const error = new Error(
      typeof data === "object" && data?.detail
        ? typeof data.detail === "string"
          ? data.detail
          : data.detail.message || "Request failed"
        : `HTTP ${response.status}`
    );
    error.status = response.status;
    error.payload = data;
    throw error;
  }
  return data;
}

export function resolveMediaUrl(path) {
  if (!path) return "";
  if (path.startsWith("http")) return path;
  return `${API_BASE}${path}`;
}

export const api = {
  getHealth: () => request("/api/health"),
  getModelInfo: () => request("/api/model-info"),
  getStats: () => request("/api/stats"),
  getHistory: (limit = 100) => request(`/api/history?limit=${limit}`),
  getHistoryDetail: (id) => request(`/api/history/${id}`),
  deleteHistoryItem: (id) =>
    request(`/api/history/${id}`, { method: "DELETE" }),
  clearHistory: () => request("/api/history", { method: "DELETE" }),
  getDiseases: () => request("/api/diseases"),
  predictLeaf: (file, engine = "auto") => {
    const formData = new FormData();
    formData.append("file", file);
    return request(`/api/predict?engine=${encodeURIComponent(engine)}`, {
      method: "POST",
      body: formData,
    });
  },
  getWeather: ({ lat, lon, location } = {}) => {
    const params = new URLSearchParams();
    if (lat !== undefined && lat !== null) params.set("lat", String(lat));
    if (lon !== undefined && lon !== null) params.set("lon", String(lon));
    if (location) params.set("location", location);
    return request(`/api/weather?${params.toString()}`);
  },
  getNearbyShops: ({ lat, lon, location, radius_m = 10000 } = {}) => {
    const params = new URLSearchParams();
    if (lat !== undefined && lat !== null) params.set("lat", String(lat));
    if (lon !== undefined && lon !== null) params.set("lon", String(lon));
    if (location) params.set("location", location);
    params.set("radius_m", String(radius_m));
    return request(`/api/shops?${params.toString()}`);
  },
};

