# Seedify - Aadhaar Seeding and Scholarship Portal

## Overview

Seedify is a comprehensive web portal for Aadhaar seeding and scholarship awareness in India. The application provides citizens with tools to manage their Aadhaar bank account linkages, track scholarship applications, and access educational resources about Direct Benefit Transfer (DBT) schemes. Built with the tagline "Awareness today for tomorrow's access," it serves as a bridge between government services and beneficiaries, ensuring proper financial inclusion through Aadhaar-enabled banking services.

The platform combines a traditional HTML/CSS/JavaScript frontend for the main user interface with a modern React-based administrative system, offering both accessibility and modern development capabilities.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
The application employs a dual frontend approach:
- **Primary Interface**: Pure HTML, CSS, and JavaScript implementation located in `client/index.html` and supporting files, providing a lightweight, accessible user experience that mimics the NPCI BASE portal design
- **Modern Interface**: React-based SPA with TypeScript support using Vite as the build tool, located in `client/src/`, designed for administrative features and enhanced user interactions
- **UI Components**: Comprehensive shadcn/ui component library with Radix UI primitives for consistent, accessible interface elements
- **Styling**: Tailwind CSS with custom CSS variables for theming, supporting dark mode and high contrast accessibility features

### Backend Architecture
- **Framework**: Express.js server with TypeScript support providing RESTful API endpoints
- **Development Server**: Vite integration for hot module replacement and development tooling
- **File Serving**: Static file serving for PDFs and educational materials with security validation
- **Storage Layer**: Flexible storage interface supporting both in-memory storage (development) and database persistence (production)
- **Session Management**: Express sessions with PostgreSQL session store via connect-pg-simple

### Data Storage Solutions
- **Database**: PostgreSQL with Neon serverless hosting for scalable cloud deployment
- **ORM**: Drizzle ORM with TypeScript support for type-safe database operations
- **Schema**: User management with username/password authentication, extensible for additional entities
- **Migrations**: Drizzle Kit for database schema versioning and deployment

### Authentication and Authorization
- **Session-based Authentication**: Traditional server-side sessions stored in PostgreSQL
- **User Model**: Simple username/password system with UUID primary keys
- **Validation**: Zod schema validation for type-safe data handling
- **Security**: Password hashing and session management following security best practices

### External Dependencies
- **Database Hosting**: Neon PostgreSQL serverless platform for cloud database services
- **Development Tools**: Replit-specific plugins for development environment integration
- **PDF Processing**: PDF.js for client-side PDF rendering and viewing capabilities
- **External Links**: Integration with National Scholarship Portal (scholarships.gov.in) and NPCI portal (website.npci.org.in)
- **Social Media**: Links to official Ministry of Social Justice and Empowerment social media accounts
- **Accessibility**: Text-to-speech capabilities via Web Speech API
- **Form Handling**: React Hook Form with Hookform resolvers for complex form validation

The architecture prioritizes accessibility, government compliance, and user experience while maintaining modern development practices and scalability for potential high-traffic government portal usage.