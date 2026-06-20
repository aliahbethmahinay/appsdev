const Utils = {
  getEl(selector) {
    return document.querySelector(selector);
  },

  getEls(selector) {
    return Array.from(document.querySelectorAll(selector));
  },

  clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  },

  createId() {
    return `item-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
  },

  sanitizeText(value) {
    const element = document.createElement('div');
    element.textContent = value.trim();
    return element.innerHTML;
  },

  formatDate(timestamp) {
    const date = new Date(timestamp);
    return date.toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  },

  calculateProgress(total, completed) {
    if (!total) return 0;
    return Math.round((completed / total) * 100);
  },

  debounce(fn, delay = 250) {
    let timeoutId;
    return (...args) => {
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => fn(...args), delay);
    };
  },

  parseJSON(value, fallback) {
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  },

  getSystemTheme() {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? CONSTANTS.THEMES.DARK : CONSTANTS.THEMES.LIGHT;
  }
};
