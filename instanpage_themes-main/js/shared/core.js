/*
 * Shared browser utilities for the static Instan[page] MVP.
 *
 * Keep this file framework-free and side-effect-light. Page scripts can use
 * the `window.Instanpage` namespace without worrying about load order between
 * independent page features.
 */
(function initInstanpageCore(window) {
  const namespace = window.Instanpage || {};

  const storage = {
    getJson(key, fallback = null) {
      try {
        const value = window.localStorage.getItem(key);
        return value ? JSON.parse(value) : fallback;
      } catch (error) {
        return fallback;
      }
    },

    setJson(key, value) {
      window.localStorage.setItem(key, JSON.stringify(value));
      return value;
    },

    getString(key, fallback = "") {
      return window.localStorage.getItem(key) ?? fallback;
    },

    setString(key, value) {
      window.localStorage.setItem(key, String(value));
      return value;
    },

    remove(key) {
      window.localStorage.removeItem(key);
    },
  };

  const text = {
    escapeHtml(value) {
      const element = window.document.createElement("div");
      element.textContent = String(value ?? "");
      return element.innerHTML;
    },

    slugify(value) {
      return String(value ?? "")
        .toLowerCase()
        .trim()
        .replace(/&/g, " dan ")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
    },

    capitalize(value) {
      const textValue = String(value ?? "");
      return textValue.charAt(0).toUpperCase() + textValue.slice(1);
    },

    initials(value) {
      return String(value ?? "")
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0])
        .join("")
        .toUpperCase();
    },
  };

  const url = {
    /*
     * Only allow protocols that are safe for user-authored CTA/contact links.
     * This prevents `javascript:` URLs from being rendered into public pages.
     */
    normalizeExternalUrl(value, fallback = "#") {
      const rawValue = String(value ?? "").trim();

      if (!rawValue) {
        return fallback;
      }

      try {
        const hasProtocol = /^[a-z][a-z0-9+.-]*:/i.test(rawValue);
        const looksLikeDomain = /^[a-z0-9.-]+\.[a-z]{2,}(?:[/:?#].*)?$/i.test(
          rawValue,
        );
        const normalizedValue =
          !hasProtocol && looksLikeDomain ? `https://${rawValue}` : rawValue;
        const parsedUrl = new URL(normalizedValue);
        const allowedProtocols = ["http:", "https:", "mailto:", "tel:"];
        return allowedProtocols.includes(parsedUrl.protocol)
          ? parsedUrl.href
          : fallback;
      } catch (error) {
        return fallback;
      }
    },
  };

  const clipboard = {
    async copyText(value) {
      if (window.navigator.clipboard && window.isSecureContext) {
        await window.navigator.clipboard.writeText(value);
        return;
      }

      const input = window.document.createElement("textarea");
      input.value = value;
      input.setAttribute("readonly", "");
      input.style.position = "absolute";
      input.style.left = "-9999px";
      window.document.body.appendChild(input);
      input.select();
      window.document.execCommand("copy");
      input.remove();
    },
  };

  window.Instanpage = {
    ...namespace,
    storage,
    text,
    url,
    clipboard,
  };
})(window);
