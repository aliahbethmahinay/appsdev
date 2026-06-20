const CONSTANTS = {
  STORAGE_KEYS: {
    ITEMS: 'checklist-app:items',
    FILTER: 'checklist-app:filter',
    THEME: 'checklist-app:theme'
  },
  FILTERS: {
    ALL: 'all',
    ACTIVE: 'active',
    COMPLETED: 'completed'
  },
  THEMES: {
    LIGHT: 'light',
    DARK: 'dark',
    AUTO: 'auto'
  },
  SELECTORS: {
    APP: '#app',
    ADD_FORM: '#add-form',
    INPUT_FIELD: '#input-field',
    THEME_TOGGLE: '#theme-toggle',
    FILTER_BUTTONS: '.filter-bar__button',
    CHECKLIST_CONTAINER: '#checklist-container',
    EMPTY_STATE: '#empty-state',
    STATS_ACTIVE: '#stat-active',
    STATS_COMPLETED: '#stat-completed',
    STATS_PROGRESS: '#stat-progress',
    CLEAR_COMPLETED: '#clear-completed-btn',
    EXPORT_BUTTON: '#export-btn'
  },
  MESSAGES: {
    ITEM_ADDED: 'Task added.',
    ITEM_UPDATED: 'Task updated.',
    ITEM_COMPLETED: 'Task updated.',
    ITEM_DELETED: 'Task removed.',
    COMPLETED_CLEARED: 'Completed tasks cleared.',
    EMPTY_NAME: 'Please enter a task description.',
    EXPORT_SUCCESS: 'Export ready.',
    INVALID_EDIT: 'Task text cannot be empty.'
  },
  LIMITS: {
    MAX_TEXT_LENGTH: 200
  }
};