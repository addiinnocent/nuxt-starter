# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Package Manager**: Uses `pnpm` (specified in packageManager field)

- **Development server**: `pnpm dev` - Starts dev server on http://localhost:3000
- **Build**: `pnpm build` - Build for production
- **Preview**: `pnpm preview` - Preview production build locally
- **Generate**: `pnpm generate` - Generate static site

## Architecture Overview

This is a **Nuxt 4** application with a hybrid UI component setup integrating both **@nuxt/ui** and **shadcn-nuxt**.

### Key Technologies
- **Nuxt 4** - Vue.js framework
- **TailwindCSS 4.x** - Styling (beta version)
- **@nuxt/ui 3.x** - Nuxt UI components
- **shadcn-nuxt** - shadcn/ui components for Nuxt
- **Prisma** - Database ORM with SQLite
- **TypeScript** - Type safety

### Project Structure
- `app/` - Nuxt 4 app directory structure
  - `pages/` - Route pages
  - `assets/css/` - Global styles
  - `plugins/` - Nuxt plugins
- `components/` - Vue components
  - `ui/` - shadcn/ui components (auto-imported)
- `lib/` - Utility functions and shared logic
- `prisma/` - Database schema and migrations

### Component System
This project uses a **dual component approach**:
1. **@nuxt/ui components** - Available globally, prefix-free
2. **shadcn-nuxt components** - Located in `components/ui/`, auto-imported

**Import aliases** (defined in components.json):
- `@/components` → components directory
- `@/lib` → lib directory
- `@/lib/utils` → utility functions
- `@/components/ui` → shadcn UI components

### Database
- **Prisma** with SQLite provider
- Generated client output: `../generated/prisma`
- Environment variable: `DATABASE_URL`

### Styling
- **TailwindCSS 4.x beta** with CSS variables
- Main CSS file: `app/assets/css/main.css`
- shadcn theme: "new-york" style with neutral base color
- Uses Lucide icons

## PR Automation Instructions

### Quick PR Creation
When the user types "pr", immediately:
1. Create a feature branch from main with format: `feature/[descriptive-name]`
2. Push current changes to the new branch
3. Create a GitHub PR with:
   - Descriptive title summarizing the changes
   - Summary section with bullet points of key changes
   - Test plan section with verification steps
4. Return the PR URL for review

### Branch Naming Convention
- `feature/[description]` - New features
- `fix/[description]` - Bug fixes
- `refactor/[description]` - Code improvements
- `docs/[description]` - Documentation updates

### PR Template Format
```
## Summary
- Key change 1
- Key change 2
- Key change 3

## Test plan
- [ ] Run `pnpm dev` and verify app starts
- [ ] Test new functionality works as expected
- [ ] Run `pnpm build` successfully
- [ ] Verify no TypeScript errors
```

## Important Instructions
- Do what has been asked; nothing more, nothing less
- NEVER create files unless absolutely necessary for achieving your goal
- ALWAYS prefer editing an existing file to creating a new one
- NEVER proactively create documentation files (*.md) or README files unless explicitly requested