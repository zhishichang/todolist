# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (localhost:5173)
npm run build    # Build for production (outputs to dist/)
npm run lint     # Run ESLint
```

## Architecture

A React 19 + Vite 6 todo list application with localStorage persistence.

- **Entry**: `src/main.jsx` renders `App` component into `#root`
- **Main App**: `src/App.jsx` contains all todo logic (add, toggle, delete) with `useState` and localStorage sync
- **Styling**: `src/index.css` (global), `src/App.css` (component-specific)
- **Assets**: Static files in `public/` and `src/assets/`
