# Dairies App — Diary Tracker 📓

A full CRUD diary tracker built with React, TypeScript, Redux Toolkit, and MirageJS. Create entries, read them back, update old ones, delete what you don't need — plus a stats panel showing useful insights about your journaling habits.</br>
Live Link: https://dairies-app.vercel.app/

---

## What it does

- Create new diary entries with a title and content
- View all entries in a clean list
- Open individual entries for a detailed view
- Edit existing entries
- Delete entries you no longer need
- Stats panel showing:
  - Total number of entries
  - Latest active month
  - Days since your first entry

---

## Why I built this

Wanted another solid project to practice Redux Toolkit with async data — specifically using MirageJS to fake a real REST API so the app behaves like it's talking to a backend. CRUD with real state management is something every frontend dev needs to nail, so this was good reps.

---

## Tech Stack

| Technology | Usage |
|------------|-------|
| React | UI and component structure |
| TypeScript | Type safety throughout |
| Redux Toolkit | Global state management |
| AsyncThunk | Handling async API calls |
| MirageJS | Mock REST API — no real backend needed |
| React Router DOM | Navigation between list and detail views |
| Vite | Build tool and dev server |
| CSS | Styling and layout |

---

## How to run it locally

```bash
git clone https://github.com/KhizerAhmad/Dairies-App.git
cd Dairies App
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Project Structure

```
Dairies App/
│
├── public/
├── src/
│   ├── components/       # Reusable UI components
│   ├── pages/            # List view, detail view, create/edit pages
│   ├── store/            # Redux store, slices, AsyncThunks
│   ├── mirage/           # MirageJS server and mock data setup
│   └── types/            # TypeScript interfaces and types
├── index.html
├── vite.config.ts
└── package.json
```

---

## Features at a glance

- **Full CRUD** — create, read, update, and delete diary entries end to end
- **Detail view** — click any entry to open a full page view
- **Stats dashboard** — total entries, latest month, and days since first entry
- **Mock API** — MirageJS intercepts all requests so it works exactly like a real backend
- **Async state** — loading, success, and error states handled cleanly with AsyncThunk
- **TypeScript throughout** — all props, state, and API responses are typed
- **Clean structure** — scalable folder layout ready to swap in a real API

---

## Available Scripts

```bash
npm run dev        # Start dev server
npm run build      # Build for production
npm run preview    # Preview production build
npm run lint       # Run ESLint
```

---

## Screenshot

<img width="1911" height="946" alt="image" src="https://github.com/user-attachments/assets/ab03f9d0-fbaf-4253-82d0-b7b83f7d5406" />


---

## Author

**Khizer Ahmad** — built this to get solid with full CRUD flows using Redux Toolkit and MirageJS in a real-feeling React + TypeScript app.

Feel free to fork it or swap MirageJS out for a real backend.
