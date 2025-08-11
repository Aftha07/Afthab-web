# replit.md

## Overview
This project is a full-stack web application, built with React and Express.js, designed as a comprehensive accounting platform for businesses, specifically featuring ZATCA compliance for Saudi Arabian entities. Its primary purpose is to provide robust financial management tools, including invoice and expense tracking, with dual authentication support (Replit OAuth and company-specific logins). The vision is to offer a complete financial solution adaptable to various deployment scenarios while ensuring compliance with regional tax regulations.

## User Preferences
Preferred communication style: Simple, everyday language.

## System Architecture
### Frontend
- **Framework**: React 18 (TypeScript, Vite)
- **UI/UX**: Shadcn/ui (Radix UI, "new-york" style), Tailwind CSS for theming (dark mode, CSS custom properties). Neutral color palette. WCAG-compliant, mobile-first, responsive design. Full RTL support for Arabic.
- **State Management**: TanStack Query
- **Routing**: Wouter
- **Form Handling**: React Hook Form (Zod validation)
- **Internationalization**: Custom i18n (English, Arabic, RTL layout)

### Backend
- **Framework**: Express.js (TypeScript, Node.js)
- **Database**: PostgreSQL (Drizzle ORM)
- **Authentication**: Dual system: Replit OAuth (OpenID Connect, Passport.js) and company-specific email/password with bcrypt.
- **Session Management**: Express sessions (PostgreSQL storage via `connect-pg-simple`)
- **Security**: reCAPTCHA integration (mocked for demo)

### Database Design
- **ORM**: Drizzle ORM with PostgreSQL dialect (`@neondatabase/serverless`).
- **Schema**: `shared/schema.ts` for shared types.
- **Key Tables**: `sessions`, `users` (Replit OAuth), `company_users`, `invoices` (ZATCA compliant), `expenses`.

### Key Components
- **Authentication System**: Secure dual authentication supporting Replit platform integration and external company users.
- **UI Component System**: Shadcn/ui-based design system ensuring consistency, accessibility, and responsiveness.
- **Financial Management Features**: Invoice management (ZATCA compliance), expense tracking, dashboard analytics, and multi-language support.

### Data Flow
- **Authentication Flow**: Standard OpenID Connect for Replit OAuth; email/password validation with bcrypt for company login. Sessions stored in PostgreSQL.
- **API Architecture**: RESTful Express routes with TypeScript type safety, centralized error handling, Zod validation (shared schemas), and TanStack Query for data management.

## External Dependencies
- **Database**: PostgreSQL (Neon serverless)
- **Authentication**: OpenID Connect (`openid-client`, `passport`), `bcrypt`
- **Session Storage**: `connect-pg-simple`
- **Validation**: `Zod`
- **Development Tools**: Vite, ESBuild, TSX, Drizzle Kit
```