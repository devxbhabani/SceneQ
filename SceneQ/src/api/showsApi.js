import { CITIES, SHOWS } from "../data/shows";

const API_BASE = "/api";

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  return response.json();
}

export async function fetchCities() {
  try {
    return await request("/cities");
  } catch {
    return CITIES;
  }
}

export async function fetchShows(params = {}) {
  const query = new URLSearchParams(params).toString();
  const suffix = query ? `?${query}` : "";
  try {
    return await request(`/shows${suffix}`);
  } catch {
    return SHOWS;
  }
}

export async function createBooking(payload) {
  try {
    return await request("/bookings", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch {
    return payload;
  }
}

export async function submitPartnerShow(payload) {
  try {
    return await request("/partner-shows", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  } catch {
    return { ok: true, ...payload };
  }
}
