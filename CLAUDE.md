# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture Overview

MTG-Trader is a Magic: The Gathering card trading application with a Go backend and Next.js frontend.

### Backend (Go)
- **Framework**: Gin web framework with GORM ORM
- **Database**: PostgreSQL with GORM for database operations
- **Architecture**: Clean architecture with handlers, services, models, and routes
- **Authentication**: Clerk integration for user authentication
- **Data Import**: Bulk data importers for MTG cards, sets, and rulings from external APIs

Key directories:
- `backend/internal/handlers/`: HTTP request handlers
- `backend/internal/services/`: Business logic layer
- `backend/internal/models/`: Database models with GORM tags
- `backend/internal/routes/`: Route definitions
- `backend/internal/database/`: Database connection setup
- `backend/importers/`: Data import scripts for MTG card data

### Frontend (Next.js)
- **Framework**: Next.js 15 with App Router
- **Styling**: Tailwind CSS v4
- **HTTP Client**: Axios via custom ApiClient wrapper
- **UI Components**: Custom components in `components/ui/`

Key directories:
- `frontend/app/`: Next.js App Router pages and layouts
- `frontend/components/ui/`: Reusable UI components
- `frontend/lib/api.js`: API client for backend communication

## Common Development Commands

### Backend (from `backend/` directory)
```bash
# Run development server
go run cmd/server/main.go

# Build the application
go build -o bin/server cmd/server/main.go

# Run data imports
go run import.go

# Install dependencies
go mod tidy
```

### Frontend (from `frontend/` directory)
```bash
# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

## Environment Configuration

Backend requires `.env` file with:
- `DATABASE_URL`: PostgreSQL connection string
- `CLERK_SECRET_KEY`: Clerk authentication secret
- `CLERK_PUBLISHABLE_KEY`: Clerk public key
- `PORT`: Server port (defaults to 8080)

Frontend uses `NEXT_PUBLIC_API_URL` for backend API communication.

## Database Models

The application uses comprehensive MTG card data models:
- `Card`: Full card information with search vectors, pricing, images
- `OracleCard`: Unique card identities across printings
- `Set`: MTG set information
- `Ruling`: Card rulings and clarifications
- `User`: User accounts via Clerk
- `Trade`: Trading functionality models

## API Structure

REST API at `/api/v1/`:
- `GET /cards/random`: Random card endpoint
- `GET /sets`: List all sets
- `GET /sets/:code`: Get cards from specific set

## Development Notes

- Backend uses PostgreSQL-specific features (arrays, JSONB, GIN indexes)
- Frontend API client expects JSON responses
- CORS configured for localhost:3000 development
- Card search uses PostgreSQL full-text search vectors
- Import scripts handle bulk MTG data from external APIs