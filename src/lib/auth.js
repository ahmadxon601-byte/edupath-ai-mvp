import { apiFetch } from "./api";

export async function getMe() {
  return apiFetch("/auth/me", { method: "GET" });
}

export async function login(email, password) {
  return apiFetch("/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function register(email, password) {
  return apiFetch("/auth/register", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  });
}

export async function logout() {
  return apiFetch("/auth/logout", { method: "POST" });
}

export async function saveProgress(trackId, data) {
  return apiFetch("/progress/save", {
    method: "POST",
    body: JSON.stringify({ trackId, data }),
  });
}

export async function updateProfile(data) {
  return apiFetch("/auth/profile", {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export async function loadProgress(trackId) {
  return apiFetch(`/progress/load?trackId=${encodeURIComponent(trackId)}`, {
    method: "GET",
  });
}
