You are a senior full-stack software architect, UI/UX designer, and frontend engineer.

Your task is to design and build a modern, minimalistic web-based checklist application.

Before writing any code, create a complete project architecture and implementation plan.

## Project Goal

Build a responsive checklist web application that feels modern, clean, fast, and intuitive.

The design philosophy should be:

* Minimalistic
* Modern
* Lightweight
* Mobile-friendly
* Accessible
* Easy to maintain
* Easy to scale

The final application should allow users to:

* Create checklist items
* Mark items as completed
* Edit checklist items
* Delete checklist items
* Reorder checklist items
* Persist checklist data using browser localStorage
* Filter:

  * All
  * Active
  * Completed
* Clear completed items
* Display progress statistics

## Deliverables

Provide the following in order:

### 1. Technical Architecture

Explain:

* Application architecture
* Component structure
* State management approach
* Data flow
* LocalStorage strategy
* Scalability considerations

### 2. Folder Structure

Create an industry-standard folder structure.

Example:

project-root/
│
├── index.html
├── assets/
│   ├── icons/
│   ├── images/
│
├── css/
│   ├── variables.css
│   ├── reset.css
│   ├── layout.css
│   ├── components.css
│   └── app.css
│
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── checklist.js
│   ├── ui.js
│   ├── events.js
│   └── utils.js
│
└── README.md

Explain the purpose of every file.

### 3. UI/UX Design Plan

Describe:

* Layout
* Typography
* Color palette
* Spacing system
* Component styling
* Mobile responsiveness
* Interaction design
* Animations

The visual style should resemble modern SaaS products.

Requirements:

* Soft shadows
* Rounded corners
* Smooth transitions
* Clean typography
* Excellent readability
* Light mode by default
* Optional dark mode support

### 4. Data Model

Design the checklist item structure.

Example:

{
id: string,
text: string,
completed: boolean,
createdAt: timestamp
}

Explain each property.

### 5. Development Roadmap

Create a step-by-step implementation plan.

Phase 1:
Core structure

Phase 2:
Checklist functionality

Phase 3:
Persistence

Phase 4:
Filtering

Phase 5:
Polish and UX

Phase 6:
Optimization

### 6. Coding Standards

Define:

* Naming conventions
* File naming
* Function naming
* CSS methodology
* Code organization
* Documentation standards

### 7. Generate Production-Ready Code

After the architecture is complete, generate all code files one by one.

Requirements:

* Vanilla HTML
* Vanilla CSS
* Vanilla JavaScript
* No frameworks
* No external dependencies
* Semantic HTML
* Responsive design
* Accessibility support
* Well-commented code
* Modular JavaScript

### 8. Future Enhancements

Recommend future features such as:

* Categories
* Tags
* Due dates
* Priority levels
* Drag-and-drop sorting
* Cloud synchronization
* User accounts
* PWA support
* Offline support
* Export/import functionality

## Quality Requirements

The solution must follow:

* SOLID principles where applicable
* Separation of concerns
* Modular architecture
* Clean Code principles
* Maintainability
* Scalability
* Accessibility best practices
* Performance optimization

Think carefully and produce the architecture before writing any code.
