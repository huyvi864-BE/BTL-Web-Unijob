import api from "./axiosClient.js";

export async function registerAccount(body) {
  const { data } = await api.post("/auth/register", body, {
    publicRequest: true,
  });

  return data;
}

export async function loginAccount(body, { signal } = {}) {
  const { data } = await api.post("/auth/login", body, {
    publicRequest: true,
    signal,
  });

  return data;
}

export async function getCurrentUser({ signal } = {}) {
  const { data } = await api.get("/users/me", { signal });
  return data.user;
}

export async function updateCurrentAccount(body) {
  const { data } = await api.patch("/users/me", body);
  return data.user;
}

export async function saveCurrentAvatar(avatarUrl, { signal } = {}) {
  const { data } = await api.put("/users/me/avatar", { avatarUrl }, { signal });
  return data.user;
}

export async function deleteCurrentAvatar({ signal } = {}) {
  const { data } = await api.delete("/users/me/avatar", { signal });
  return data.user;
}

const profilePaths = {
  student: "/users/me/student-profile",
  employer: "/users/me/company-profile",
};

export async function getMyProfile(role, { signal } = {}) {
  const { data } = await api.get(profilePaths[role], { signal });
  return data.profile;
}

export async function saveMyProfile(role, body, { signal } = {}) {
  const { data } = await api.put(profilePaths[role], body, { signal });
  return data.profile;
}

export async function patchMyProfile(role, body, { signal } = {}) {
  const { data } = await api.patch(profilePaths[role], body, { signal });
  return data.profile;
}

export async function deleteMyProfile(role, { signal } = {}) {
  await api.delete(profilePaths[role], { signal });
}
