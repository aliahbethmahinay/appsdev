class ChecklistManager {
  constructor(items = []) {
    this.items = Array.isArray(items) ? items : [];
  }

  addItem(text) {
    const sanitized = Utils.sanitizeText(text);
    if (!sanitized) {
      throw new Error(CONSTANTS.MESSAGES.EMPTY_NAME);
    }

    const item = {
      id: Utils.createId(),
      text: sanitized,
      completed: false,
      createdAt: Date.now(),
      updatedAt: Date.now()
    };

    this.items.unshift(item);
    return item;
  }

  updateItem(id, newText) {
    const sanitized = Utils.sanitizeText(newText);
    if (!sanitized) {
      throw new Error(CONSTANTS.MESSAGES.INVALID_EDIT);
    }

    const item = this.items.find(entry => entry.id === id);
    if (!item) return null;

    item.text = sanitized;
    item.updatedAt = Date.now();
    return item;
  }

  deleteItem(id) {
    this.items = this.items.filter(item => item.id !== id);
  }

  toggleCompletion(id) {
    const item = this.items.find(entry => entry.id === id);
    if (!item) return null;
    item.completed = !item.completed;
    item.updatedAt = Date.now();
    return item;
  }

  clearCompleted() {
    this.items = this.items.filter(item => !item.completed);
  }

  reorderItems(sourceId, targetId) {
    const sourceIndex = this.items.findIndex(item => item.id === sourceId);
    const targetIndex = this.items.findIndex(item => item.id === targetId);
    if (sourceIndex === -1 || targetIndex === -1 || sourceIndex === targetIndex) return;

    const [sourceItem] = this.items.splice(sourceIndex, 1);
    this.items.splice(targetIndex, 0, sourceItem);
  }

  getFilteredItems(filter) {
    if (filter === CONSTANTS.FILTERS.ACTIVE) {
      return this.items.filter(item => !item.completed);
    }
    if (filter === CONSTANTS.FILTERS.COMPLETED) {
      return this.items.filter(item => item.completed);
    }
    return [...this.items];
  }

  getStats() {
    const total = this.items.length;
    const completed = this.items.filter(item => item.completed).length;
    const active = total - completed;
    return {
      total,
      completed,
      active,
      progress: Utils.calculateProgress(total, completed)
    };
  }
}
