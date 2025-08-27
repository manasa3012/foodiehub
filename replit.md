# FoodieHub - Online Food Delivery Application

## Overview

FoodieHub is a modern full-stack food delivery application that enables users to browse restaurants, view menus, add items to cart, and place orders. The application is built with a React frontend using TypeScript and shadcn/ui components, an Express.js backend with TypeScript, and PostgreSQL for data persistence. The system integrates Replit's authentication system for user management and provides a complete food ordering experience from restaurant discovery to order tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Styling**: Tailwind CSS with shadcn/ui component library for consistent design system
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and API data caching
- **Build Tool**: Vite for fast development and optimized production builds
- **Component Structure**: Modular component architecture with reusable UI components

### Backend Architecture
- **Runtime**: Node.js with Express.js framework using TypeScript
- **API Design**: RESTful API with structured route handlers
- **Database Layer**: Drizzle ORM for type-safe database operations and migrations
- **Session Management**: Express sessions with PostgreSQL storage for user persistence
- **Error Handling**: Centralized error handling middleware with proper HTTP status codes
- **Development**: Hot reload with tsx for seamless development experience

### Data Storage
- **Primary Database**: PostgreSQL with Neon serverless hosting
- **Schema Management**: Drizzle Kit for database migrations and schema updates
- **Connection**: Connection pooling with @neondatabase/serverless for scalability
- **Data Models**: Comprehensive schema covering users, restaurants, menu items, orders, cart items, and sessions

### Authentication & Authorization
- **Authentication Provider**: Replit's OpenID Connect (OIDC) system
- **Session Strategy**: Server-side sessions stored in PostgreSQL
- **User Management**: Automatic user creation and profile management
- **Security**: HTTP-only cookies with secure session handling
- **Authorization**: Route-level protection for authenticated endpoints

### Key Features Implementation
- **Restaurant Discovery**: Search and filter functionality with cuisine categories
- **Menu Management**: Dynamic menu display with vegetarian indicators and pricing
- **Shopping Cart**: Persistent cart with quantity management and real-time updates
- **Order Processing**: Complete order workflow from cart to order history
- **User Profiles**: User account management with order history tracking
- **Responsive Design**: Mobile-first approach with adaptive layouts

## External Dependencies

### Core Framework Dependencies
- **@neondatabase/serverless**: PostgreSQL database hosting and connection management
- **drizzle-orm**: Type-safe database ORM with PostgreSQL support
- **express**: Web application framework for Node.js backend
- **react**: Frontend UI library for component-based architecture
- **@tanstack/react-query**: Server state management and data fetching

### UI and Styling
- **@radix-ui/***: Accessible UI primitives for complex components
- **tailwindcss**: Utility-first CSS framework for styling
- **class-variance-authority**: Type-safe variant handling for components
- **lucide-react**: Icon library for consistent iconography

### Development Tools
- **vite**: Build tool and development server
- **typescript**: Static type checking for both frontend and backend
- **tsx**: TypeScript execution for Node.js development
- **esbuild**: Fast JavaScript bundler for production builds

### Authentication & Session
- **openid-client**: OpenID Connect implementation for Replit auth
- **passport**: Authentication middleware for Express
- **express-session**: Session management middleware
- **connect-pg-simple**: PostgreSQL session store

### Utility Libraries
- **wouter**: Lightweight routing for React applications
- **date-fns**: Date manipulation and formatting utilities
- **clsx**: Conditional className utility
- **nanoid**: Unique ID generation for entities