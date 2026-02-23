# GitHub Copilot Instructions

This file provides guidance to GitHub Copilot when working with code in this repository.

## Project Overview

**webdx** is a modern web application built with Vite 8 (beta), React 19, and TypeScript 5.9. The application provides a fast, interactive user interface and is designed to be deployed on Vercel.

**Author:** Felipe Parra
**Agent on Board:** GitHub Copilot
**Deployment:** Vercel

## Development Commands

### Full Application Development

```bash
# Run the development server with Vite
pnpm dev

# Build the production application
pnpm build

# Preview the production build locally
pnpm preview
```

### Code Quality

```bash
pnpm lint             # Run ESLint
```

## Architecture

### High-Level Structure

The application follows a standard React Single Page Application (SPA) architecture:

1. **Frontend (Vite/React/TypeScript)**: UI layer using React 19, Vite for fast bundling and Hot Module Replacement (HMR), and TypeScript for type safety.

```
src/
├── assets/                 # Static assets
├── components/             # UI components
│   └── cfp-terminal.tsx    # Terminal component
├── App.tsx                 # Main application component
├── main.tsx                # Application entry point
└── index.css               # Global styles
```

## Key Concepts

### React 19 Features

- Leverage React 19 features and hooks where appropriate.
- Ensure components are functional and use hooks for state and side effects.

### Vite Configuration

- The project uses Vite 8 (beta) for fast builds and development.
- Configuration is managed in `vite.config.ts`.

### Deployment

- The application is configured for deployment on Vercel. Ensure that build scripts and output directories (`dist/`) align with Vercel's expectations for Vite projects.

## File Naming Conventions

- **TypeScript**: `camelCase.ts`, `PascalCase.tsx` for components
- **Components**: `kebab-case.tsx` (e.g., `cfp-terminal.tsx`) or `PascalCase.tsx`

## Code Style

### TypeScript

- Use arrow functions for components
- Destructure props
- Prefer `const` over `let`
- Use async/await over `.then()`
- Ensure strict type checking is maintained

## Important Constraints

1. **Vercel Deployment**: Ensure all features are compatible with Vercel's edge network and build process.
2. **Performance**: Keep the bundle size small and leverage Vite's optimization features.
