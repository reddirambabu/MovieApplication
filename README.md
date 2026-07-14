# MovieApplication (Stream+)

> **Production-grade OTT Streaming Platform** built with **React 19**, **Vite**, **JavaScript**, and the **TMDB API**.

> **Note:** This README is a comprehensive starter documentation based on the current project structure and the engineering practices configured in this repository.

---

# Table of Contents

1. Project Overview
2. Features
3. Technology Stack
4. Architecture
5. Folder Structure
6. Installation
7. Environment Variables
8. Available Scripts
9. Coding Standards
10. Git Workflow
11. Repository Standards
12. CI / Code Quality
13. Security
14. Deployment
15. Roadmap
16. License
17. Author

---

# before commit need to check :

- npm run build
- npm run lint

# Project Overview

Stream+ is a Hotstar-inspired OTT streaming application created for learning production-grade React architecture.

Goals:

- Clean Architecture
- Reusable Components
- Service Layer
- Custom Hooks
- Responsive UI
- Enterprise Git Workflow
- GitHub Actions Ready
- Production Folder Structure

---

# Features

## Home

- Hero Banner
- Trending Movies
- Popular Movies
- Upcoming Movies
- Top Rated Movies
- Horizontal Sliders

## Movies

- Genre Filter
- Pagination
- Responsive Grid

## Movie Details

- Hero Section
- Poster
- Runtime
- Rating
- Overview
- Cast (TMDB Credits)
- Similar Movies

## Search

- Debounced Search
- Loading State
- Empty State

## Watchlist

- Local Storage
- Persistent Data

---

# Technology Stack

| Category   | Technology          |
| ---------- | ------------------- |
| Frontend   | React 19            |
| Build Tool | Vite                |
| Language   | JavaScript          |
| Routing    | React Router DOM v7 |
| HTTP       | Axios               |
| Icons      | React Icons         |
| Styling    | CSS3                |
| API        | TMDB                |

---

# Architecture

App
→ Router
→ MainLayout
→ Pages
→ Components
→ Hooks
→ Services
→ TMDB API

---

# Folder Structure

Current project structure follows:

- api/
- assets/
- components/
  - common
  - layout
  - movie
  - ui
- constants/
- hooks/
- layouts/
- pages/
- routes/
- services/
- styles/
- utils/

Each layer has a single responsibility:

- Components = UI
- Hooks = business logic
- Services = API communication
- Pages = screen composition

---

# Installation

```bash
git clone https://github.com/<your-username>/MovieApplication.git
cd MovieApplication
npm install
npm run dev
```

---

# Environment Variables

Create `.env`

```env
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
```

Create `.env.example`

```env
VITE_TMDB_API_KEY=YOUR_API_KEY_HERE
```

Never commit `.env`.

---

# Available Scripts

```bash
npm run dev
npm run build
npm run preview
npm run lint
npm run format
npm run format:check
```

---

# Coding Standards

- Functional Components
- React Hooks
- React.memo where appropriate
- Lazy Loading
- Service Layer
- No API calls inside UI Components
- Reusable Components
- CSS Separation
- BEM-friendly naming

---

# Git Workflow

main
→ feature/feature-name
→ commit
→ push
→ Pull Request
→ Review
→ Merge
→ Delete Branch

Use Conventional Commits:

- feat:
- fix:
- docs:
- refactor:
- style:
- chore:
- build:
- ci:
- test:

---

# Repository Standards

Configured / Planned:

- README
- CONTRIBUTING
- CODEOWNERS
- Issue Templates
- Pull Request Template
- Branch Protection
- ESLint
- Prettier
- EditorConfig
- Husky
- lint-staged
- Commitlint
- GitHub Actions
- Dependabot
- CodeQL

---

# CI / Code Quality

CI performs:

- Install
- Build
- Lint

Pre-commit:

- ESLint
- Prettier

Commit validation:

- Conventional Commits

---

# Security

- .env ignored
- .env.example committed
- Dependabot
- CodeQL
- Branch Protection

---

# Deployment

Recommended:

- Vercel

Build:

```bash
npm run build
```

Output:

```text
dist/
```

---

# Roadmap

- Authentication
- Trailer Modal
- Continue Watching
- User Profiles
- Multi-language
- PWA
- Infinite Scroll
- Backend Integration

---

# License

Educational and portfolio project.

Movie data provided by TMDB.

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

# Author

**Rambabu**

GitHub:
https://github.com/<your-username>

LinkedIn:
https://linkedin.com/in/<your-profile>

---

# Acknowledgements

- React
- Vite
- TMDB
- React Router
- Axios
- React Icons
