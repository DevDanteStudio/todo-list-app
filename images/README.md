# Todo List Application

A fully functional Todo List web application with data persistence using localStorage.

## Live Demo

[View Live Site](https://github.com/DevDanteStudio/todo-list-app)

## Features

- Add new tasks
- Mark tasks as complete/incomplete
- Edit existing tasks
- Delete tasks
- Filter tasks (All/Active/Completed)
- Clear all completed tasks
- Task counters (Total/Active/Completed)
- LocalStorage - data persists after refresh
- Smooth animations
- Fully responsive design

## Technologies Used

- **HTML5** - Structure
- **CSS3** - Styling, animations, responsive design
- **JavaScript (ES6+)** - Functionality, DOM manipulation, localStorage

## Screenshots

![Todo App](screenshots/todo-app.png)

## Key Features

### Data Persistence

All tasks are saved to browser's localStorage, so your data survives page refreshes!

### CRUD Operations

- **Create:** Add new tasks
- **Read:** View all tasks
- **Update:** Edit task text, toggle completion status
- **Delete:** Remove individual tasks or clear all completed

### Filter System

- View all tasks
- View only active tasks
- View only completed tasks

### Real-time Stats

- Total tasks count
- Active tasks count
- Completed tasks count

## Getting Started

1. Clone the repository

```bash
git clone https://github.com/DevDanteStudio/todo-list-app.git
```

2. Open `index.html` in your browser

That's it! No build process, no dependencies.

## Project Structure

```
todo-list-app/
├── index.html       # Main HTML file
├── style.css        # All styles
├── script.js        # All JavaScript
└── README.md        # Documentation
```

## Code Highlights

### LocalStorage Implementation

Tasks are automatically saved to localStorage on every change and loaded on page load.

### Filter System

Dynamic rendering based on selected filter without page reload.

### Edit Mode

In-place editing with save/cancel options.

## Responsive Design

Works perfectly on:

- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## Learning Outcomes

This project demonstrates:

- JavaScript DOM manipulation
- Event handling and delegation
- LocalStorage API usage
- Array methods (map, filter, reduce)
- State management
- CRUD operations
- Responsive CSS design
- User experience optimization

## Future Enhancements

- [ ] Drag and drop to reorder tasks
- [ ] Task categories/tags
- [ ] Due dates and reminders
- [ ] Dark mode toggle
- [ ] Export tasks to JSON
- [ ] Multiple lists

## Author

**DevDanteStudio**

- GitHub: [@DevDanteStudio](https://github.com/DevDanteStudio)
- Building in public: 30-day coding challenge

## License

This project is open source and available for learning purposes.

---

**Built by DevDanteStudio**

_Day 11-12 of my 30-day coding journey_
