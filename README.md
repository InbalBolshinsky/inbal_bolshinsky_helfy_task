# Task Manager

A full-stack task manager with an endless carousel, built with Node.js/Express and React.

## Tech stack

- **Backend:** Node.js, Express, cors
- **Frontend:** React (Vite), plain CSS
- **Storage:** in-memory array (no database)

## Project structure

```
task-manager/
├── backend/
│   ├── middleware/
│   │   ├── validateTask.js    # input validation
│   │   └── errorHandler.js    # global error handler
│   ├── routes/
│   │   └── tasks.js           # all task endpoints
│   └── server.js              # app setup, runs on port 4000
└── frontend/
    └── src/
        ├── components/
        │   ├── TaskList.jsx    # endless carousel
        │   ├── TaskItem.jsx    # single task card
        │   ├── TaskForm.jsx    # create / edit form
        │   └── TaskFilter.jsx  # All / Completed / Pending
        ├── services/
        │   └── api.js          # all requests to the backend
        └── App.jsx             # main state and logic
```

## How to run

You need Node.js installed. Run the backend and frontend in two separate terminals.

**Backend**

```bash
cd task-manager/backend
npm install
npm start
```

The server runs on http://localhost:4000

**Frontend**

```bash
cd task-manager/frontend
npm install
npm run dev
```

Open the address shown in the terminal (usually http://localhost:5173)

## API endpoints

| Method | Endpoint              | Description              |
| ------ | --------------------- | ------------------------ |
| GET    | /api/tasks            | Get all tasks            |
| POST   | /api/tasks            | Create a new task        |
| PUT    | /api/tasks/:id        | Update a task            |
| DELETE | /api/tasks/:id        | Delete a task            |
| PATCH  | /api/tasks/:id/toggle | Toggle completion status |

## Assumptions and design decisions

**General**

- Single user, no authentication.
- Data is stored in memory, so it resets when the backend restarts (as required).

**Backend**

- `id`, `createdAt` and `completed` are set by the server, not the client. New tasks always start as not completed.
- `title` is required. `description` is optional (defaults to an empty string) and `priority` is optional (defaults to `medium`).
- IDs come from a counter (`nextID`), not the array length, so an ID is never reused after a delete.
- `PUT` replaces the editable fields (title, description, priority). Completion status can only be changed through the toggle endpoint.
- `DELETE` returns `200` with the deleted task instead of `204`, so every response has a JSON body and the frontend can handle all responses the same way.
- All errors are returned as JSON in the same shape: `{ "error": "message" }`, including unknown routes (404) and invalid JSON bodies (400).

**Frontend**

- The project uses Vite instead of Create React App (which is deprecated), so the frontend runs with `npm run dev` on port 5173, and component files use the `.jsx` extension.
- All task state lives in `App`. Child components receive data and callbacks through props.
- All HTTP requests are in `services/api.js`, so components never call `fetch` directly.
- The filtered list is calculated from `tasks` and `filter` on every render instead of being stored in its own state.
- Validation runs on both sides: the frontend for instant feedback, the backend because requests can be sent without the UI.
- Editing happens in a modal rather than inline, because the cards are moving inside the carousel.

**Carousel**

- Implemented with a CSS `@keyframes` animation on `transform`, so it runs smoothly without re-rendering React components.
- The cards are rendered twice and the row moves left by exactly 50% (one copy), which makes the loop seamless.
- With only a few tasks, they are repeated until there are at least 6 cards, so the row always fills the screen.
- With one task, the card is shown without animation. With no tasks, a message is shown.
- The animation speed is the same for any number of tasks (4 seconds per card), and it pauses on hover so the buttons can be clicked.

**Styling**

- Plain CSS only, with the Nunito font from Google Fonts.

## Time spent

| Part               | Time    |
| ------------------ | ------- |
| Backend            | ~1h 20m |
| Frontend           | ~2h     |
| Styling and README | ~40m    |

## Resources

Documentation I used while building this project:

- [Node.js documentation](https://nodejs.org/docs/latest/api/)
- [Express.js documentation](https://expressjs.com/)
- [React documentation](https://react.dev/)
- [Vite documentation](https://vite.dev/guide/)
- [MDN Web Docs](https://developer.mozilla.org/) (Fetch API, CSS animations, flexbox)
- [Google Fonts: Nunito](https://fonts.google.com/specimen/Nunito)
