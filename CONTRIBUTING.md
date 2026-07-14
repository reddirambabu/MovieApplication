# Contributing to MovieApplication

Thank you for your interest in contributing to MovieApplication.

This project follows enterprise-level development practices to maintain code quality, consistency, and scalability.

---

# Development Environment

## Requirements

- Node.js 22+
- npm 10+
- Git
- VS Code (Recommended)

---

# Installation

Clone the repository.

```bash
git clone https://github.com/reddirambabu/MovieApplication.git
```

Move into the project.

```bash
cd MovieApplication
```

Install dependencies.

```bash
npm install
```

Create your environment file.

```bash
cp .env.example .env
```

Add your TMDB API key.

Start the development server.

```bash
npm run dev
```

---

# Branch Strategy

Never work directly on the main branch.

Create a feature branch.

```bash
git checkout -b feature/movie-search
```

Examples

- feature/movie-details
- feature/watchlist
- feature/navbar
- fix/movie-card
- refactor/movie-service

---

# Commit Message Convention

Use Conventional Commits.

Examples

```
feat: add search functionality

fix: resolve movie card issue

style: improve navbar spacing

docs: update README

refactor: optimize movie service

ci: add GitHub Actions workflow
```

---

# Pull Request Process

Before creating a Pull Request:

- Update your branch
- Resolve merge conflicts
- Run ESLint
- Run project build
- Verify responsive layout

Commands

```bash
npm run lint

npm run build
```

Create a Pull Request using the provided template.

---

# Coding Standards

Follow the existing project architecture.

- Use reusable components
- No inline styles
- No hardcoded URLs
- Use service layer for API calls
- Keep components small
- Follow BEM naming
- Follow folder structure
- Write readable code

---

# Code Review Checklist

- Build passes
- Lint passes
- Responsive UI verified
- No unused code
- No console.log
- No unnecessary re-renders
- Proper component naming

---

# Reporting Bugs

Use the Bug Report template.

---

# Requesting Features

Use the Feature Request template.

---

# Questions

Open a GitHub Discussion or Issue if you have any questions.

---

Thank you for contributing to MovieApplication.
