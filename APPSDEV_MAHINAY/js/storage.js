class StorageManager {
  saveItems(items) {
    localStorage.setItem(CONSTANTS.STORAGE_KEYS.ITEMS, JSON.stringify(items));
  }

  loadItems() {
    const raw = localStorage.getItem(CONSTANTS.STORAGE_KEYS.ITEMS);
    if (!raw) return [];
    const items = Utils.parseJSON(raw, []);
    if (!Array.isArray(items)) return [];
    return items.map(item => ({
      ...item,
      completed: Boolean(item.completed)
    }));
  }

  saveFilter(filter) {
    localStorage.setItem(CONSTANTS.STORAGE_KEYS.FILTER, filter);
  }

  loadFilter() {
    return localStorage.getItem(CONSTANTS.STORAGE_KEYS.FILTER) || CONSTANTS.FILTERS.ALL;
  }

  saveTheme(theme) {
    localStorage.setItem(CONSTANTS.STORAGE_KEYS.THEME, theme);
  }

  loadTheme() {
    const stored = localStorage.getItem(CONSTANTS.STORAGE_KEYS.THEME);
    return stored || CONSTANTS.THEMES.AUTO;
  }

  exportJSON(items) {
    return JSON.stringify({
      exportedAt: Date.now(),
      items
    }, null, 2);
  }
}

const storage = new StorageManager();
