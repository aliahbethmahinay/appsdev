class ChecklistApp {
  constructor() {
    this.storage = storage;
    this.checklist = new ChecklistManager(this.storage.loadItems());
    this.filter = this.storage.loadFilter();
    this.theme = this.storage.loadTheme();
    this.events = new EventHandler(this);
    this.autoSave = Utils.debounce(() => this.saveState(), 180);
  }

  init() {
    ui.setTheme(this.theme);
    ui.updateFilterSelection(this.filter);
    ui.renderItems(this.checklist.getFilteredItems(this.filter));
    ui.updateStats(this.checklist.getStats());
    this.events.init();
    this.observeThemeChanges();
  }

  saveState() {
    this.storage.saveItems(this.checklist.items);
    this.storage.saveFilter(this.filter);
    this.storage.saveTheme(this.theme);
  }

  addItem(text) {
    this.checklist.addItem(text);
    this.render();
    ui.showNotification(CONSTANTS.MESSAGES.ITEM_ADDED, 'success');
    this.autoSave();
  }

  editItem(itemId, newText) {
    try {
      this.checklist.updateItem(itemId, newText);
      ui.showNotification(CONSTANTS.MESSAGES.ITEM_UPDATED, 'success');
      this.render();
      this.autoSave();
    } catch (error) {
      ui.showNotification(error.message, 'error');
    }
  }

  deleteItem(itemId) {
    this.checklist.deleteItem(itemId);
    ui.showNotification(CONSTANTS.MESSAGES.ITEM_DELETED, 'success');
    this.render();
    this.autoSave();
  }

  toggleCompletion(itemId) {
    this.checklist.toggleCompletion(itemId);
    this.render();
    this.autoSave();
  }

  setFilter(filterType) {
    this.filter = filterType;
    ui.updateFilterSelection(filterType);
    this.render();
    this.autoSave();
  }

  clearCompleted() {
    this.checklist.clearCompleted();
    ui.showNotification(CONSTANTS.MESSAGES.COMPLETED_CLEARED, 'success');
    this.render();
    this.autoSave();
  }

  exportTasks() {
    const json = this.storage.exportJSON(this.checklist.items);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `checklist-export-${Date.now()}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
    ui.showNotification(CONSTANTS.MESSAGES.EXPORT_SUCCESS, 'success');
  }

  toggleTheme() {
    this.theme = this.theme === CONSTANTS.THEMES.DARK ? CONSTANTS.THEMES.LIGHT : CONSTANTS.THEMES.DARK;
    ui.setTheme(this.theme);
    this.saveState();
  }

  reorderItems(sourceId, targetId) {
    this.checklist.reorderItems(sourceId, targetId);
    this.render();
    this.autoSave();
  }

  render() {
    ui.setTheme(this.theme);
    ui.updateFilterSelection(this.filter);
    ui.renderItems(this.checklist.getFilteredItems(this.filter));
    ui.updateStats(this.checklist.getStats());
  }

  observeThemeChanges() {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    mediaQuery.addEventListener('change', () => {
      if (this.theme === CONSTANTS.THEMES.AUTO) {
        ui.setTheme(this.theme);
      }
    });
  }
}

window.ChecklistApp = new ChecklistApp();
document.addEventListener('DOMContentLoaded', () => window.ChecklistApp.init());
