<!--
Sync Impact Report
===================
Version change: N/A -> 1.0.0 (initial creation)
Added sections:
  - Core Principles (7 principles)
  - Technology Stack
  - Development Workflow
  - Governance
Templates requiring updates:
  - .momorph/templates/plan-template.md: no update needed (already references constitution)
  - .momorph/templates/spec-template.md: no update needed (responsive breakpoints already present)
  - .momorph/templates/tasks-template.md: no update needed (TDD flow already enforced)
Follow-up TODOs: none
-->

# Agentic Coding Live Demo Constitution

## Core Principles

### I. Clean Code

All code MUST be readable, concise, and self-documenting. Functions MUST do one thing and do it well. Names MUST clearly convey intent. Files MUST NOT exceed 300 lines; functions MUST NOT exceed 50 lines. Dead code, commented-out code, and unused imports MUST be removed immediately. Prefer explicit over clever.

### II. Organized Source Structure

The project follows Next.js App Router conventions with a clear separation of concerns:

```
src/
  app/              # Routes, layouts, pages (Next.js App Router)
    (auth)/         # Auth-related routes (grouped)
    (protected)/    # Authenticated routes (grouped)
    api/            # API routes (Route Handlers)
  components/       # Reusable UI components
    ui/             # Primitive/base components
    [feature]/      # Feature-specific components
  libs/             # Shared libraries and utilities
    supabase/       # Supabase client configuration
  hooks/            # Custom React hooks
  types/            # Shared TypeScript type definitions
  utils/            # Pure utility functions
```

Every new file MUST fit into this structure. New top-level directories under `src/` MUST NOT be created without a constitution amendment. Path alias `@/*` MUST be used for all imports from `src/`.

### III. Test-First (TDD)

Tests MUST be written before implementation code. The Red-Green-Refactor cycle MUST be followed:
1. Write a failing test that defines the desired behavior
2. Write the minimum code to make the test pass
3. Refactor while keeping tests green

Integration tests MUST cover all API routes and Supabase interactions. Component tests MUST cover user interactions and edge cases.

### IV. Responsive Design

All UI MUST support three breakpoints:
- **Mobile**: < 768px (design-first)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

Tailwind CSS responsive utilities MUST be used (`sm:`, `md:`, `lg:`). Mobile-first approach MUST be followed: base styles target mobile, then progressively enhance for larger screens. Touch targets MUST be at least 44x44px on mobile.

### V. Security (OWASP Compliance)

All code MUST follow OWASP secure coding practices:
- **Input Validation**: All user input MUST be validated and sanitized on both client and server
- **Authentication**: Supabase Auth MUST be used for all auth flows; session tokens MUST be handled via `@supabase/ssr` cookies only
- **Authorization**: Server-side route protection MUST use middleware; Row Level Security (RLS) MUST be enabled on all Supabase tables
- **XSS Prevention**: User-generated content MUST be escaped; `dangerouslySetInnerHTML` MUST NOT be used without explicit security review
- **CSRF**: All state-changing operations MUST go through Server Actions or API Route Handlers with proper origin validation
- **Secrets**: Environment variables MUST NOT be exposed to the client; `NEXT_PUBLIC_` prefix MUST only be used for non-sensitive values
- **Dependencies**: `yarn audit` MUST be run before each release; known vulnerabilities MUST be resolved

### VI. Best Practices: Next.js + Cloudflare + Supabase

- **Server Components by default**: Components MUST be Server Components unless they require client-side interactivity (`"use client"`)
- **Data Fetching**: Server Components MUST fetch data directly; Client Components MUST use Server Actions or Route Handlers
- **Caching**: Leverage Cloudflare edge caching and Next.js built-in caching; cache-control headers MUST be set appropriately
- **Error Handling**: Every route segment MUST have an `error.tsx` boundary; `loading.tsx` MUST be used for streaming
- **Supabase Client Usage**: Use `createServerClient` in Server Components/Actions/Route Handlers; use `createBrowserClient` only in Client Components
- **Cloudflare Compatibility**: All server-side code MUST be compatible with Cloudflare Workers runtime (no Node.js-only APIs without polyfills); use `getCloudflareContext()` for bindings access
- **TypeScript**: Strict mode MUST remain enabled; `any` type MUST NOT be used except with explicit justification; prefer `unknown` + type narrowing

### VII. Simplicity (YAGNI)

Code MUST solve the current requirement, not hypothetical future ones. Abstractions MUST NOT be introduced until at least two concrete use cases exist. Premature optimization MUST be avoided. When in doubt, choose the simpler approach.

## Technology Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router) | 15.x |
| Runtime | React | 19.x |
| Language | TypeScript | 5.x (strict) |
| Styling | Tailwind CSS | 4.x |
| Database & Auth | Supabase (`@supabase/ssr`, `@supabase/supabase-js`) | latest |
| Deployment | Cloudflare Workers (via `@opennextjs/cloudflare`) | latest |
| Package Manager | Yarn | 1.22.x |
| Linting | ESLint + eslint-config-next | 9.x |
| Dev Server | Next.js Turbopack | built-in |

New dependencies MUST be justified against existing capabilities. Prefer platform/framework built-ins over third-party libraries.

## Development Workflow

1. **Branch**: Create a feature branch from `main`
2. **Test**: Write failing tests for the new behavior
3. **Implement**: Write minimal code to pass tests
4. **Lint**: Run `yarn lint` and fix all issues
5. **Review**: Self-review against this constitution's principles
6. **Commit**: Use conventional commits (`feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`)
7. **PR**: Open a pull request targeting `main`

**Local development**: `yarn dev` (Turbopack)
**Build check**: `yarn build`
**Deploy**: `yarn deploy` (Cloudflare Workers)

## Governance

This constitution is the single source of truth for all development decisions. All code reviews MUST verify compliance with these principles. Violations MUST be documented and justified if accepted.

**Amendment process**:
1. Propose changes via PR modifying this file
2. Document rationale for each change
3. Version bump follows semver: MAJOR for principle removal/redefinition, MINOR for new principles/sections, PATCH for clarifications

**Version**: 1.0.0 | **Ratified**: 2026-03-10 | **Last Amended**: 2026-03-10
