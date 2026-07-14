# 🎬 Stream+ — Production-Grade OTT Streaming Platform

## Overview

**Stream+** is a production-grade OTT streaming platform inspired by modern streaming services such as Disney+ Hotstar. It is built using **React 19**, **Vite**, and the **TMDB API**, following scalable software architecture, reusable component design, and industry-standard coding practices.

The project focuses on maintainability, performance, responsiveness, and clean architecture rather than simply displaying movie data.

This repository is intended for:

- Portfolio
- Upskilling
- React architecture learning
- Production coding standards
- Interview demonstrations

---

# Demo

After deployment, add screenshots or live demo links here.

**Live Demo**

```
https://your-vercel-url.vercel.app
```

**Screenshots**

- Home
- Movies
- Movie Details
- TV Shows
- Search
- Watchlist

---

# Features

## Home

- Hero Banner
- Trending Movies
- Popular Movies
- Upcoming Movies
- Top Rated Movies
- Horizontal Movie Rows
- Smooth Horizontal Scrolling

## Movies

- Discover Movies
- Genre Filtering
- Sort Movies
- Pagination
- Responsive Grid
- Loading States
- Error Handling

## Movie Details

- Cinematic Hero Banner
- Movie Poster
- Rating
- Runtime
- Description
- Cast Section
- Similar Movies

## TV Shows

- Trending Shows
- Popular Shows
- Top Rated Shows
- Airing Today

## Search

- Debounced Search
- Live Results
- Empty States
- Loading Skeleton

## Watchlist

- Local Storage
- Add Movie
- Remove Movie
- Persistent Data

---

# Technology Stack

## Frontend

- React 19
- Vite
- React Router DOM v7
- Axios
- React Icons
- CSS3

## API

TMDB (The Movie Database)

## Deployment

- Vercel

---

# Folder Structure

```text
src
│
├── api
│     tmdbApi.js
│
├── assets
│     fonts
│     icons
│     images
│
├── components
│
│   ├── common
│   │      LoadingState
│   │      Skeleton
│   │
│   ├── layout
│   │      Navbar
│   │      Footer
│   │
│   ├── movie
│   │      CastList
│   │      GenreFilter
│   │      HeroBanner
│   │      MovieCard
│   │      MovieFilters
│   │      MovieGrid
│   │      MovieHero
│   │      MovieInfo
│   │      MovieRow
│   │      MovieSkeleton
│   │      Pagination
│   │      RecommendationRow
│   │      TrailerModal
│   │
│   └── ui
│          Button
│          Image
│          SectionTitle
│
├── constants
│      apiConstants.js
│      routes.js
│
├── hooks
│      useDebounce
│      useHomeMovies
│      useMovieDetails
│      useMoviesPage
│      useSearch
│      useTVShowsPage
│      useWatchlist
│
├── layouts
│      MainLayout
│
├── pages
│      Home
│      Movies
│      MovieDetails
│      TVShows
│      Search
│      Watchlist
│      NotFound
│
├── routes
│      AppRouter.jsx
│
├── services
│      imageService
│      movieService
│      tvService
│      watchlistService
│
├── styles
│      base
│      components
│      pages
│
└── utils
```

---

# Architecture

```
App

↓

React Router

↓

Main Layout

↓

Pages

↓

Reusable Components

↓

Custom Hooks

↓

Services

↓

TMDB API
```

The application follows a layered architecture to separate UI, business logic, and API communication.

---

# Coding Standards

- Functional Components
- React Hooks
- Reusable UI Components
- Service Layer
- No API calls inside UI Components
- Responsive Design
- Component-based Folder Structure
- CSS Separation
- Reusable Hooks
- Lazy Loading
- Error Boundaries Ready
- Production Naming Conventions

---

# Installation

Clone repository

```bash
git clone https://github.com/<your-username>/stream-plus.git
```

Move into project

```bash
cd stream-plus
```

Install dependencies

```bash
npm install
```

Start development server

```bash
npm run dev
```

---

# Environment Variables

Create a file named:

```
.env
```

Add:

```env
VITE_TMDB_API_KEY=YOUR_TMDB_API_KEY
```

Never commit `.env` to GitHub.

---

# .env.example

Create:

```
.env.example
```

Example:

```env
VITE_TMDB_API_KEY=YOUR_API_KEY_HERE
```

---

# Git Ignore

Ensure the following files are ignored:

```gitignore
node_modules
dist
.env
.env.local
.env.production.local
.env.development.local
.vscode
.DS_Store
```

---

# TMDB Setup

1. Create an account at https://www.themoviedb.org/
2. Generate an API Key.
3. Add the key to your `.env` file.
4. Restart the development server.

---

# Available Scripts

Development

```bash
npm run dev
```

Production Build

```bash
npm run build
```

Preview

```bash
npm run preview
```

Lint

```bash
npm run lint
```

---

# Performance Optimizations

- React.memo
- Lazy Loading
- Dynamic Imports
- Custom Hooks
- Component Reuse
- Image Optimization
- API Layer Separation
- Horizontal Virtual Rendering Ready

---

# Responsive Design

Supports

- Desktop
- Laptop
- Tablet
- Mobile

---

# Future Enhancements

- Authentication
- User Profiles
- Video Streaming
- Continue Watching
- Watch History
- Trailer Modal
- Theme Switching
- Multiple Languages
- Infinite Scroll
- PWA
- Offline Support
- Notifications
- Firebase Authentication
- Backend Integration
- Recommendation Engine

---

# Deployment

Recommended deployment:

- Vercel

Build command

```bash
npm run build
```

Output directory

```
dist
```

---

# License

This project is developed for educational, learning, and portfolio purposes.

Movie data is provided by **The Movie Database (TMDB)**.

This product uses the TMDB API but is not endorsed or certified by TMDB.

---

# Author

**Rambabu**

React Developer

GitHub

```
https://github.com/<your-github-username>
```

LinkedIn

```
https://linkedin.com/in/<your-linkedin-profile>
```

---

# Acknowledgements

- React Team
- Vite
- TMDB
- React Router
- Axios
- React Icons

---

# Support

If you found this project helpful:

⭐ Star the repository.

Fork it.

Share your feedback.

Happy Coding! 🚀
