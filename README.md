# MTG-Trader

A Magic: The Gathering card trading platform built with Go and Next.js.

## Features

- Browse and search MTG cards with full-text search
- View card details including images, pricing, and legalities
- Explore MTG sets and their cards
- User authentication via Clerk
- Comprehensive card database with import tools

## Tech Stack

### Backend
- **Go 1.24** with Gin web framework
- **PostgreSQL** database with GORM ORM
- **Clerk** for authentication
- Full-text search with PostgreSQL vectors

### Frontend
- **Next.js 15** with App Router
- **React 19** with modern hooks
- **Tailwind CSS v4** for styling
- **Axios** for API communication

## Prerequisites

- Go 1.24 or higher
- Node.js 18 or higher
- PostgreSQL 12 or higher
- Clerk account for authentication

## Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd mtg-trader
```

### 2. Backend Setup
```bash
cd backend

# Install Go dependencies
go mod tidy

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your database and Clerk credentials

# Run database migrations (if applicable)
# The application will create tables automatically via GORM

# Import MTG card data
go run import.go
```

### 3. Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Create environment file for API URL
echo "NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1" > .env.local
```

## Running the Application

### Development Mode

1. **Start the backend server:**
```bash
cd backend
go run cmd/server/main.go
```
Server will run on `http://localhost:8080`

2. **Start the frontend development server:**
```bash
cd frontend
npm run dev
```
Frontend will run on `http://localhost:3000`

### Production Build

**Backend:**
```bash
cd backend
go build -o bin/server cmd/server/main.go
./bin/server
```

**Frontend:**
```bash
cd frontend
npm run build
npm start
```

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgres://username:password@localhost:5432/mtg_trader?sslmode=disable
CLERK_SECRET_KEY=your_clerk_secret_key
CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
PORT=8080
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:8080/api/v1
```

## API Endpoints

- `GET /api/v1/cards/random` - Get a random card
- `GET /api/v1/sets` - List all MTG sets
- `GET /api/v1/sets/:code` - Get cards from a specific set

## Database Schema

The application uses comprehensive MTG data models:

- **Cards**: Full card information with search vectors, pricing, images
- **Oracle Cards**: Unique card identities across printings
- **Sets**: MTG set information and metadata
- **Rulings**: Official card rulings and clarifications
- **Users**: User accounts managed by Clerk
- **Trades**: Trading functionality (future feature)

## Data Import

The application includes importers for MTG card data:

```bash
cd backend
go run import.go
```

This will import:
- Card data from bulk APIs
- Set information
- Oracle card data
- Official rulings

## Development

### Code Structure

**Backend (`backend/`):**
```
cmd/server/          # Application entry point
internal/
  ├── handlers/      # HTTP request handlers
  ├── services/      # Business logic
  ├── models/        # Database models
  ├── routes/        # Route definitions
  ├── database/      # Database connection
  ├── middleware/    # HTTP middleware
  └── utils/         # Utility functions
importers/           # Data import scripts
```

**Frontend (`frontend/`):**
```
app/                 # Next.js App Router pages
components/ui/       # Reusable UI components
lib/                 # Utility libraries and API client
```

### Common Commands

**Backend:**
```bash
go run cmd/server/main.go    # Run development server
go build -o bin/server cmd/server/main.go    # Build binary
go mod tidy                  # Update dependencies
```

**Frontend:**
```bash
npm run dev         # Development server
npm run build       # Production build
npm run lint        # Run ESLint
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.