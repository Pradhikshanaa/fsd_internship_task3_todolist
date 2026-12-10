# Task List App (FSD Internship – Task 3)

A simple, responsive task list built with HTML, CSS, and vanilla JavaScript.

## Features

- **Add Tasks**: Enter a task and submit via the **Add** button or `Enter`. Empty and whitespace-only inputs are rejected.
- **Mark Completed**: Use the checkbox next to any task to toggle it as completed (styled with a strikethrough) or incomplete.
- **Delete Tasks**: Click **Delete** on a task to remove only that item.
- **Persistence**: Tasks and their completion states are saved in `localStorage` (under `practice-tasks`) and restored automatically on page load or refresh.

## Project Structure

- `index.html` – Semantic HTML structure (`#form`, `#text`, `#list`, `#message`).
- `style.css` – Responsive layout and completed-task styling.
- `app.js` – Task state management, safe DOM rendering with `textContent`, and `localStorage` save/load helpers.

## Run Locally

Open `index.html` in a browser, or serve the folder locally:

```bash
python -m http.server 8000 --bind 127.0.0.1
```

Then visit `http://127.0.0.1:8000`.
