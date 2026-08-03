# 📝 Todo App

A clean, minimal todo list app built with **Next.js 14** and **Tailwind CSS** — data persists in your browser via localStorage, no backend needed.

![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38bdf8?style=flat-square&logo=tailwindcss)
![License](https://img.shields.io/badge/license-MIT-green?style=flat-square)
![Status](https://img.shields.io/badge/status-active-brightgreen?style=flat-square)

---

## ✨ Features

- ✅ Add new todos with a click or by pressing `Enter`
- ✔️ Mark todos as complete (click to toggle)
- 🗑️ Delete individual todos
- 💾 Auto-save to `localStorage` — data stays after refresh
- 📊 Progress counter (e.g. "2 dari 5 selesai")
- 📱 Responsive — works on mobile and desktop

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18.18 or higher
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone this repository
git clone https://github.com/gumelargr-code/todo-app.git

# 2. Navigate into the project folder
cd todo-app

# 3. Install dependencies
npm install

# 4. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| [Next.js 14](https://nextjs.org/) | React framework with App Router |
| [React](https://react.dev/) | UI library (useState, useEffect) |
| [Tailwind CSS](https://tailwindcss.com/) | Utility-first styling |
| localStorage | Client-side data persistence |

---

## 📁 Project Structure

```
todo-app/
├── app/
│   ├── page.js         # Main todo list page (Home component)
│   ├── layout.js       # Root layout wrapper
│   └── globals.css     # Global styles
├── public/             # Static assets
├── next.config.mjs     # Next.js configuration
├── tailwind.config.js  # Tailwind configuration
└── package.json
```

---

## 🧠 Key Concepts Used

- **Client Components** (`'use client'`) — required for browser APIs and interactivity
- **useState** — manages todo list and input field state
- **useEffect** — syncs state with localStorage on load and on every change
- **Immutable state updates** — using spread operator instead of `.push()` to trigger re-renders correctly

---

## 🗺️ Roadmap

- [ ] Filter todos (All / Active / Completed)
- [ ] Edit existing todos inline
- [ ] Due dates & priority levels
- [ ] Dark mode toggle
- [ ] Drag-and-drop reordering
- [ ] Sync to database (Supabase / PlanetScale)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

> Built as a learning project to explore Next.js App Router, React hooks, and client-side state management.