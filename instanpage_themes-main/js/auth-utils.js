const AUTH_USER_STORAGE_KEY = "instanpage-user";
const AuthStorage = window.Instanpage?.storage || {
  getJson(key, fallback = null) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch (error) {
      return fallback;
    }
  },
  setJson(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
    return value;
  },
};

window.AuthUtils = {
  getUser() {
    return AuthStorage?.getJson(AUTH_USER_STORAGE_KEY, null) || null;
  },

  saveUser(user) {
    return AuthStorage.setJson(AUTH_USER_STORAGE_KEY, user);
  },

  normalizeEmail(email) {
    return email.trim().toLowerCase();
  },

  async hashPassword(password) {
    const encodedPassword = new TextEncoder().encode(password);
    const hashBuffer = await crypto.subtle.digest("SHA-256", encodedPassword);
    return Array.from(new Uint8Array(hashBuffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  },

  async verifyPassword(password, expectedHash) {
    const passwordHash = await this.hashPassword(password);
    return passwordHash === expectedHash;
  },
};
