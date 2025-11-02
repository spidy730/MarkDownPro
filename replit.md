# Markdown Editor

## Overview

This is a productivity-focused markdown editor with real-time preview capabilities, AI-powered autosuggestion, PDF export, and custom CSS styling. The application follows a design system approach similar to VS Code and Notion, prioritizing a distraction-free workspace and efficient workflows.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React with TypeScript
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: React hooks with local storage persistence for content and settings
- **UI Library**: Shadcn/ui components built on Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and theme support (light/dark modes)
- **Build Tool**: Vite for fast development and optimized production builds

**Component Structure**:
- Split-pane layout using `react-resizable-panels` for editor/preview separation
- Monospace fonts (JetBrains Mono) for editor, sans-serif (Inter) for preview and UI
- Real-time markdown rendering using the `marked` library
- Custom CSS injection system for preview styling

**Key Features**:
- Live preview with synchronized scrolling
- AI-powered text suggestions with Tab-to-accept UX pattern
- PDF export using `html2pdf.js` with configurable options
- Persistent editor state (markdown content and custom CSS) via localStorage
- Word/character counting
- Theme toggle with system preference detection

### Backend Architecture

**Runtime**: Node.js with Express
- **Server Framework**: Express with TypeScript
- **Development**: Hot module replacement via Vite middleware in development mode
- **API Design**: RESTful endpoints with JSON request/response

**API Endpoints**:
- `POST /api/suggest` - AI autosuggestion endpoint accepting context and cursor position, returning text completions

**AI Integration**:
- Google Gemini AI (`@google/genai`) for generating markdown text suggestions
- Context-aware completions based on preceding text (last 5 lines)
- Configured for brief, natural continuations (1-2 sentences)

**Storage Layer**:
- Currently uses in-memory storage (`MemStorage` class)
- Designed with interface pattern (`IStorage`) for future database integration
- Database-ready with Drizzle ORM configuration for PostgreSQL

### Data Storage Solutions

**Current Implementation**:
- Client-side: Browser localStorage for markdown content and custom CSS
- Server-side: In-memory storage (stateless, suitable for single-session use)

**Database Configuration** (prepared but not actively used):
- **ORM**: Drizzle ORM with PostgreSQL dialect
- **Driver**: Neon serverless PostgreSQL client (`@neondatabase/serverless`)
- **Migration Path**: `./migrations` directory configured
- **Schema Location**: `./shared/schema.ts`
- Environment variable required: `DATABASE_URL`

**Rationale**: The application currently operates as a client-heavy editor with optional AI features. Database integration is scaffolded for future features like document persistence, user accounts, or collaborative editing.

### External Dependencies

**Third-Party Services**:
- **Google Gemini AI**: Text generation service for autosuggestion feature
  - API Key required: `GEMINI_API_KEY` environment variable
  - Model: `gemini-2.0-flash-exp`
  - Error handling for missing API key returns HTTP 500

**UI Component Libraries**:
- **Radix UI**: Accessible component primitives (dialogs, popovers, checkboxes, etc.)
- **Shadcn/ui**: Pre-styled component system with customizable design tokens
- **Lucide React**: Icon library

**Frontend Libraries**:
- **TanStack Query** (`@tanstack/react-query`): Data fetching and caching
- **Wouter**: Lightweight routing
- **marked**: Markdown-to-HTML conversion
- **html2pdf.js**: Client-side PDF generation
- **react-resizable-panels**: Draggable split-pane layout

**Development Tools**:
- **Replit Plugins**: Development banner, cartographer, and runtime error overlay (development only)
- **PostCSS**: CSS processing with Tailwind and autoprefixer

**Database & ORM** (configured, not actively used):
- **Drizzle ORM**: Type-safe database toolkit
- **Neon Serverless**: PostgreSQL database driver
- **drizzle-zod**: Schema validation integration

**Styling**:
- **Tailwind CSS**: Utility-first CSS framework
- **class-variance-authority**: Component variant management
- **Google Fonts**: Inter (UI/headings) and JetBrains Mono (editor) fonts