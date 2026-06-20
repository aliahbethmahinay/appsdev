class UIManager {
  constructor() {
    this.checklistContainer = Utils.getEl(CONSTANTS.SELECTORS.CHECKLIST_CONTAINER);
    this.emptyState = Utils.getEl(CONSTANTS.SELECTORS.EMPTY_STATE);
    this.filterButtons = Utils.getEls(CONSTANTS.SELECTORS.FILTER_BUTTONS);
    this.statActive = Utils.getEl(CONSTANTS.SELECTORS.STATS_ACTIVE);
    this.statCompleted = Utils.getEl(CONSTANTS.SELECTORS.STATS_COMPLETED);
    this.statProgress = Utils.getEl(CONSTANTS.SELECTORS.STATS_PROGRESS);
    this.themeToggle = Utils.getEl(CONSTANTS.SELECTORS.THEME_TOGGLE);
  }

  renderItems(items) {
    this.checklistContainer.innerHTML = '';
    if (!items.length) {
      this.emptyState.style.display = 'grid';
      return;
    }

    this.emptyState.style.display = 'none';
    const fragment = document.createDocumentFragment();

    items.forEach(item => {
      fragment.appendChild(this.createItemElement(item));
    });

    this.checklistContainer.appendChild(fragment);
  }

  createItemElement(item) {
    const wrapper = document.createElement('article');
    wrapper.className = `checklist-item animate-fade-in${item.completed ? ' checklist-item--completed' : ''}`;
    wrapper.setAttribute('draggable', 'true');
    wrapper.dataset.id = item.id;
    wrapper.innerHTML = `
      <label class="checklist-item__checkbox" aria-label="Mark task as completed">
        <input type="checkbox" ${item.completed ? 'checked' : ''} aria-label="Toggle complete status" />
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
      </label>
      <div class="checklist-item__content">
        <div class="checklist-item__title" data-item-text>${item.text}</div>
        <div class="checklist-item__meta">
          <span>Added ${Utils.formatDate(item.createdAt)}</span>
          <span>${item.completed ? 'Completed' : 'Pending'}</span>
        </div>
      </div>
      <div class="checklist-item__actions">
        <button class="action-button action-edit" type="button" data-action="edit" aria-label="Edit task">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z"></path>
          </svg>
        </button>
        <button class="action-button action-delete" type="button" data-action="delete" aria-label="Delete task">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path>
            <path d="M10 11v6"></path>
            <path d="M14 11v6"></path>
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path>
          </svg>
        </button>
      </div>
    `;

    return wrapper;
  }

  updateFilterSelection(activeFilter) {
    this.filterButtons.forEach(button => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle('filter-badge--active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  updateStats(stats) {
    this.statActive.textContent = stats.active;
    this.statCompleted.textContent = stats.completed;
    this.statProgress.textContent = `${stats.progress}%`;
  }

  setTheme(theme) {
    const root = document.documentElement;
    if (theme === CONSTANTS.THEMES.DARK) {
      root.dataset.theme = CONSTANTS.THEMES.DARK;
    } else if (theme === CONSTANTS.THEMES.LIGHT) {
      root.dataset.theme = CONSTANTS.THEMES.LIGHT;
    } else {
      root.dataset.theme = Utils.getSystemTheme();
    }
  }

  showNotification(message, type = 'success') {
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();

    const notification = document.createElement('div');
    notification.className = `notification notification--${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    window.setTimeout(() => notification.remove(), 2600);
  }

  activateEditMode(itemId, currentText) {
    const itemEl = this.checklistContainer.querySelector(`[data-id="${itemId}"]`);
    if (!itemEl) return;

    const titleEl = itemEl.querySelector('[data-item-text]');
    const editInput = document.createElement('input');
    editInput.className = 'edit-input';
    editInput.value = currentText;
    editInput.setAttribute('aria-label', 'Edit task text');
    editInput.dataset.originalText = currentText;
    editInput.dataset.itemId = itemId;

    titleEl.replaceWith(editInput);
    editInput.focus();
    editInput.select();
  }

  exitEditMode(itemId, text) {
    const itemEl = this.checklistContainer.querySelector(`[data-id="${itemId}"]`);
    if (!itemEl) return;

    const input = itemEl.querySelector('.edit-input');
    if (!input) return;

    const titleEl = document.createElement('div');
    titleEl.className = 'checklist-item__title';
    titleEl.dataset.itemText = '';
    titleEl.textContent = text;

    input.replaceWith(titleEl);
  }
}

const ui = new UIManager();
