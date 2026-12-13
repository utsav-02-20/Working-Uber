const API_BASE = import.meta.env.VITE_API_URL || "";

const TOKEN_KEYS = {
  user: "userToken",
  captain: "captainToken",
};

/**
 * Send a JSON request to the backend API and return the parsed payload.
 */
async function apiRequest(path, { method = "GET", body, role } = {}) {
  const token = role ? localStorage.getItem(TOKEN_KEYS[role]) : null;
  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      credentials: "include",
      ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
    });
  } catch {
    throw new Error("Unable to reach server. Make sure the backend is running.");
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    const message =
      data?.error ||
      data?.errors?.[0]?.msg ||
      `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  return data;
}

export function saveAuthToken(role, token) {
  if (token) {
    localStorage.setItem(TOKEN_KEYS[role], token);
  }
}

export function clearAuthToken(role) {
  localStorage.removeItem(TOKEN_KEYS[role]);
}

export function getAuthToken(role) {
  return localStorage.getItem(TOKEN_KEYS[role]);
}

export async function registerUser(payload) {
  const data = await apiRequest("/users/register", {
    method: "POST",
    body: payload,
  });
  saveAuthToken("user", data.token);
  return data;
}

export async function loginUser(payload) {
  const data = await apiRequest("/users/login", {
    method: "POST",
    body: payload,
  });
  saveAuthToken("user", data.token);
  return data;
}

export async function getUserProfile() {
  return apiRequest("/users/profile", { role: "user" });
}

export async function logoutUser() {
  try {
    await apiRequest("/users/logout", { method: "POST", role: "user" });
  } finally {
    clearAuthToken("user");
  }
}

export async function forgotUserPassword(payload) {
  return apiRequest("/users/forgot-password", {
    method: "POST",
    body: payload,
  });
}

export async function resetUserPassword(payload) {
  return apiRequest("/users/reset-password", {
    method: "POST",
    body: payload,
  });
}

export async function registerCaptain(payload) {
  const data = await apiRequest("/captain/register", {
    method: "POST",
    body: payload,
  });
  saveAuthToken("captain", data.token);
  return data;
}

export async function loginCaptain(payload) {
  const data = await apiRequest("/captain/login", {
    method: "POST",
    body: payload,
  });
  saveAuthToken("captain", data.token);
  return data;
}

export async function getCaptainProfile() {
  return apiRequest("/captain/profile", { role: "captain" });
}

export async function logoutCaptain() {
  try {
    await apiRequest("/captain/logout", { method: "POST", role: "captain" });
  } finally {
    clearAuthToken("captain");
  }
}

export async function forgotCaptainPassword(payload) {
  return apiRequest("/captain/forgot-password", {
    method: "POST",
    body: payload,
  });
}

export async function resetCaptainPassword(payload) {
  return apiRequest("/captain/reset-password", {
    method: "POST",
    body: payload,
  });
}
