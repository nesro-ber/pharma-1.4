# Overview

Pharma Digital is a full-stack pharmacy management application that connects pharmacies with patients through a modern web platform. The application allows pharmacies to list their products and enables patients to search for medications and healthcare products across multiple pharmacy locations. Built with React/TypeScript frontend and Express.js backend, it's currently transitioning from Firebase to a PostgreSQL-based architecture using Drizzle ORM.

# User Preferences

Preferred communication style: Simple, everyday language.
Code preferences: Preserve existing Firebase integration and beautiful frontend design.
UI preferences: 
- Remove proximity sorting feature for pharmacy users (detaillant) - completed Aug 6, 2025
- Laboratory selection mandatory when adding products - completed Jan 8, 2025  
- Hide pharmacy/medicament toggle when viewing specific pharmacy - completed Jan 8, 2025
- Hide product counts in header for non-logged users - completed Jan 8, 2025

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool for fast development and hot module replacement
- **UI Library**: Shadcn/UI components built on Radix UI primitives with Tailwind CSS for modern, accessible styling
- **State Management**: React hooks for local state management and TanStack Query for efficient server state caching and synchronization
- **Routing**: Single-page application with modal-based navigation for seamless user experience
- **Design System**: Custom theme using CSS variables with responsive design patterns

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js for robust server-side operations
- **API Design**: RESTful API with comprehensive endpoints for pharmacies and products management
- **Request Handling**: JSON body parsing with URL-encoded form support and centralized error handling middleware
- **Development Setup**: Integrated Vite middleware for development hot reloading and efficient build processes
- **Build Process**: ESBuild for optimized server bundling with separate client and server build workflows

## Data Layer Architecture
- **Database Migration**: Currently transitioning from Firebase Firestore to PostgreSQL with Drizzle ORM
- **Schema Management**: Drizzle Kit for database schema migrations and type-safe database operations
- **Current State**: Hybrid implementation with Firebase services still active during migration period
- **Storage Interface**: Abstracted storage layer with in-memory fallback and database implementations

## Database Schema Design
**Current Schema (Drizzle/PostgreSQL)**:
- **users**: User authentication with username/password credentials
- **pharmacies**: Pharmacy profiles including contact information, location data, and business details
- **products**: Comprehensive product catalog with pricing, stock status, pharmacy associations, and categorization

**Legacy Firebase Collections**:
- **pharmacies**: Pharmacy profiles with Firebase user authentication integration
- **grossistes**: Grossiste/distributor profiles with access to all laboratory filters
- **labos**: Laboratory profiles with laboratory-specific access restrictions and laboratoryName field
- **products**: Product listings with real-time synchronization capabilities
- **analytics**: Product click tracking for analytics dashboard

## Authentication & Authorization
- **Firebase Authentication**: Email/password authentication with automatic user creation and session management
- **Role-Based Access**: Support for three user types - pharmacy (detaillant), grossiste (laboratory distributor), and labo (laboratory manufacturer)
- **Access Control**: Different features based on user role:
  - **Regular users** (not logged in): View all products and pharmacies
  - **Pharmacy users** (logged in): Manage their own products, standard product filters
  - **Grossiste users** (logged in): View all products with additional laboratory filtering (Seidal, Merinar, Biopharm, etc.)
  - **Laboratory users** (logged in): Read-only access to their own laboratory products only, with analytics dashboard showing most searched products
- **Laboratory Restrictions**: Laboratory accounts must specify which laboratory they represent during registration and can only view products from that specific laboratory
- **Geolocation Requirements**: Google Maps URL is mandatory during account creation for accurate geolocation-based sorting and distance calculations
- **Session Management**: Firebase handles authentication state persistence with automatic token refresh

# Performance Optimizations (Updated Aug 2025)

## Recent Performance Improvements
- **Pagination Always Enabled**: Removed fallback to loading all products, ensuring consistent performance at scale
- **Search Debouncing**: Added 500ms debounce to reduce API calls during typing (useDebounce hook)
- **Pharmacy Location Caching**: Implemented localStorage caching for geocoded pharmacy coordinates (24-hour cache)
- **Optimized Filtering**: Created dedicated useOptimizedFilters hook to prevent unnecessary re-renders
- **Loading State Management**: Added proper loading indicators and prevented duplicate API calls
- **Performance Monitoring**: Added PerformanceIndicator component to show loading states and result counts

## Scalability Features
- **Smart Pagination**: 12 items per page with infinite scroll for products
- **Cached Geocoding**: Pharmacy locations cached locally to avoid repeated API calls
- **Memoized Filters**: Expensive filtering operations properly memoized with correct dependencies
- **Debounced Search**: User input debounced to reduce server load during typing
- **Loading Prevention**: Multiple safeguards against duplicate API calls

## Current Performance Limitations
- Client-side filtering (server-side filtering recommended for 10,000+ products)
- Firebase read costs scale with user count
- Geocoding API has rate limits (mitigated by caching)

# External Dependencies

## Database Services
- **Neon Database**: PostgreSQL database service with connection pooling via @neondatabase/serverless
- **Firebase Firestore**: Legacy NoSQL database for real-time data operations (being phased out)
- **Firebase Authentication**: User authentication and session management service (transitioning)

## ORM and Data Management
- **Drizzle ORM**: Type-safe SQL query builder with schema validation and migration support
- **Drizzle Kit**: Database migration tools and schema management utilities
- **Zod**: Runtime type validation for API requests and database schema validation

## UI Framework and Styling
- **Radix UI**: Comprehensive headless component library providing accessible UI primitives
- **Tailwind CSS**: Utility-first CSS framework with custom theme configuration and responsive design system
- **Shadcn/UI**: Pre-built component library combining Radix UI with Tailwind CSS styling
- **Lucide React**: Modern icon library for consistent visual elements

## Development and Build Tools
- **Vite**: Fast build tool and development server with hot module replacement
- **ESBuild**: High-performance bundler for production server builds
- **TanStack Query**: Server state management with caching, background updates, and optimistic updates
- **TypeScript**: Static type checking across the entire application stack