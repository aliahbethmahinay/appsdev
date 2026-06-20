class EventHandler {
  constructor(app) {
    this.app = app;
    this.addForm = Utils.getEl(CONSTANTS.SELECTORS.ADD_FORM);
    this.inputField = Utils.getEl(CONSTANTS.SELECTORS.INPUT_FIELD);
    this.filterButtons = Utils.getEls(CONSTANTS.SELECTORS.FILTER_BUTTONS);
    this.clearCompletedBtn = Utils.getEl(CONSTANTS.SELECTORS.CLEAR_COMPLETED);
    this.exportBtn = Utils.getEl(CONSTANTS.SELECTORS.EXPORT_BUTTON);
    this.themeToggle = Utils.getEl(CONSTANTS.SELECTORS.THEME_TOGGLE);
    this.checklistContainer = Utils.getEl(CONSTANTS.SELECTORS.CHECKLIST_CONTAINER);
  }

  init() {
    this.addForm.addEventListener('submit', this.handleAddTask.bind(this));
    this.filterButtons.forEach(button => button.addEventListener('click', this.handleFilterChange.bind(this)));
    this.clearCompletedBtn.addEventListener('click', this.handleClearCompleted.bind(this));
    this.exportBtn.addEventListener('click', this.handleExport.bind(this));
    this.themeToggle.addEventListener('click', this.handleThemeToggle.bind(this));
    this.checklistContainer.addEventListener('click', this.handleChecklistClick.bind(this));
    this.checklistContainer.addEventListener('keydown', this.handleChecklistKeydown.bind(this));
    this.checklistContainer.addEventListener('focusout', this.handleEditBlur.bind(this));
    this.checklistContainer.addEventListener('dragstart', this.handleDragStart.bind(this));
    this.checklistContainer.addEventListener('dragover', this.handleDragOver.bind(this));
    this.checklistContainer.addEventListener('drop', this.handleDrop.bind(this));
    this.checklistContainer.addEventListener('dragend', this.handleDragEnd.bind(this));
    document.addEventListener('keydown', this.handleShortcuts.bind(this));
  }

  handleAddTask(event) {
    event.preventDefault();
    const value = this.inputField.value.trim();
    if (!value) {
      ui.showNotification(CONSTANTS.MESSAGES.EMPTY_NAME, 'error');
      return;
    }

    try {
      this.app.addItem(value);
      this.inputField.value = '';
      this.inputField.focus();
    } catch (error) {
      ui.showNotification(error.message, 'error');
    }
  }

  handleFilterChange(event) {
    const selectedFilter = event.currentTarget.dataset.filter;
    this.app.setFilter(selectedFilter);
  }

  handleClearCompleted() {
    this.app.clearCompleted();
  }

  handleExport() {
    this.app.exportTasks();
  }

  handleThemeToggle() {
    this.app.toggleTheme();
  }

  handleChecklistClick(event) {
    const button = event.target.closest('button[data-action]');
    const listItem = event.target.closest('[data-id]');
    if (!listItem) return;
    const itemId = listItem.dataset.id;

    if (button) {
      const action = button.dataset.action;
      if (action === 'delete') {
        this.app.deleteItem(itemId);
        return;
      }
      if (action === 'edit') {
        const currentText = listItem.querySelector('[data-item-text]').textContent;
        ui.activateEditMode(itemId, currentText);
        return;
      }
    }

    const checkbox = event.target.closest('input[type="checkbox"]');
    if (checkbox) {
      this.app.toggleCompletion(itemId);
    }
  }

  handleChecklistKeydown(event) {
    const input = event.target.closest('.edit-input');
    if (!input) return;

    const itemId = input.dataset.itemId;
    const trimmed = input.value.trim();

    if (event.key === 'Enter') {
      event.preventDefault();
      this.submitEdit(itemId, trimmed, input.dataset.originalText);
    }

    if (event.key === 'Escape') {
      event.preventDefault();
      ui.exitEditMode(itemId, input.dataset.originalText);
    }
  }

  handleEditBlur(event) {
    const input = event.target.closest('.edit-input');
    if (!input) return;

    const itemId = input.dataset.itemId;
    const trimmed = input.value.trim();
    const original = input.dataset.originalText;
    if (trimmed && trimmed !== original) {
      this.submitEdit(itemId, trimmed, original);
      return;
    }

    ui.exitEditMode(itemId, original);
  }

  submitEdit(itemId, newText, originalText) {
    if (!newText) {
      ui.showNotification(CONSTANTS.MESSAGES.INVALID_EDIT, 'error');
      ui.exitEditMode(itemId, originalText);
      return;
    }
    this.app.editItem(itemId, newText);
  }

  handleDragStart(event) {
    const listItem = event.target.closest('[data-id]');
    if (!listItem) return;
    event.dataTransfer.effectAllowed = 'move';
    event.dataTransfer.setData('text/plain', listItem.dataset.id);
    listItem.classList.add('dragging');
  }

  handleDragOver(event) {
    event.preventDefault();
    const listItem = event.target.closest('[data-id]');
    if (!listItem) return;
    listItem.style.opacity = '0.92';
  }

  handleDrop(event) {
    event.preventDefault();
    const targetItem = event.target.closest('[data-id]');
    const sourceId = event.dataTransfer.getData('text/plain');
    if (!targetItem || !sourceId) return;
    const targetId = targetItem.dataset.id;
    if (sourceId === targetId) return;
    this.app.reorderItems(sourceId, targetId);
  }

  handleDragEnd(event) {
    const listItem = event.target.closest('[data-id]');
    if (!listItem) return;
    listItem.classList.remove('dragging');
    this.app.render();
  }

  handleShortcuts(event) {
    if (event.ctrlKey && event.key.toLowerCase() === 'n') {
      event.preventDefault();
      this.inputField.focus();
    }
    if (event.ctrlKey && event.shiftKey && event.key.toLowerCase() === 'd') {
      event.preventDefault();
      this.app.toggleTheme();
    }
    if (event.key === 'Escape') {
      const active = document.activeElement;
      if (active && active.classList.contains('edit-input')) {
        active.blur();
      }
    }
  }
}
