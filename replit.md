# Abbas Ali Portfolio Website

## Overview

This is a modern, professional portfolio website for Abbas Ali, a Full Stack MERN Developer. The application showcases a complete portfolio with multiple pages including home, about, projects, services, contact, and resume sections. Built with React, TypeScript, and modern UI frameworks, it features smooth animations, dark/light mode toggle, and responsive design optimized for performance across all devices.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application follows a modern React architecture pattern:
- **Framework**: React 18 with TypeScript for type safety and better development experience
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management and React hooks for local state
- **Styling**: Tailwind CSS with custom CSS variables for theming, providing utility-first styling approach
- **UI Components**: Radix UI primitives with shadcn/ui component system for accessible, customizable components
- **Animations**: Framer Motion for smooth animations and transitions throughout the site

### Backend Architecture
The backend uses a minimal Express.js setup:
- **Server Framework**: Express.js with TypeScript
- **Development Setup**: Hot reloading with Vite integration for seamless development experience
- **Routing**: Modular route registration system with API prefix structure
- **Storage Interface**: Abstracted storage layer supporting both in-memory and database implementations

### Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM for type-safe database operations
- **Schema Management**: Drizzle Kit for database migrations and schema management
- **Connection**: Neon Database serverless connection for scalable PostgreSQL hosting
- **Development Storage**: In-memory storage implementation for development and testing

### Authentication and Authorization
- **Schema**: User table with username/password fields using UUID primary keys
- **Validation**: Zod schema validation for type-safe data validation
- **Session Management**: Built-in session support through Express middleware
- **Storage**: Connect-pg-simple for PostgreSQL session storage

### Component Architecture
- **Design System**: Consistent component library based on shadcn/ui with customizable variants
- **Theme Support**: CSS custom properties enabling seamless dark/light mode switching
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities
- **Accessibility**: Radix UI primitives ensure WCAG compliance and keyboard navigation

### Performance Optimizations
- **Build Process**: Vite for fast development and optimized production builds
- **Code Splitting**: Automatic route-based code splitting for optimal loading
- **Asset Optimization**: Automated asset optimization through Vite pipeline
- **Caching**: React Query provides intelligent caching for API responses

## External Dependencies

### UI and Styling
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **Radix UI**: Headless UI primitives for accessible component foundation
- **Framer Motion**: Animation library for smooth transitions and interactions
- **Font Awesome**: Icon library for consistent iconography
- **Google Fonts**: Inter font family for modern typography

### Form Management
- **React Hook Form**: Performant form library with minimal re-renders
- **Zod**: TypeScript-first schema validation library
- **@hookform/resolvers**: Integration layer between React Hook Form and Zod

### Database and Storage
- **Neon Database**: Serverless PostgreSQL database hosting
- **Drizzle ORM**: Type-safe ORM with excellent TypeScript integration
- **Connect-pg-simple**: PostgreSQL session store for Express sessions

### Development Tools
- **Vite**: Fast build tool and development server
- **TypeScript**: Static type checking for enhanced development experience
- **ESBuild**: Fast JavaScript bundler for production builds
- **PostCSS**: CSS post-processing for Tailwind CSS compilation

### Runtime Dependencies
- **React Router**: Wouter for lightweight client-side routing
- **TanStack React Query**: Server state management and caching
- **Class Variance Authority**: Utility for creating component variants
- **clsx**: Utility for conditional CSS class concatenation