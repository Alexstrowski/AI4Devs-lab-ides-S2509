# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Structure

This is a full-stack TypeScript application with React frontend and Express backend using Prisma ORM and PostgreSQL database.

- `frontend/`: React TypeScript application bootstrapped with Create React App
- `backend/`: Express TypeScript server with Prisma ORM
- `docker-compose.yml`: PostgreSQL database container configuration

## Development Commands

### Backend Development
```bash
cd backend
npm install                 # Install dependencies
npm run dev                 # Start development server with hot reload (ts-node-dev)
npm run build              # Compile TypeScript to dist/
npm start                  # Run compiled JavaScript from dist/
npm test                   # Run Jest tests
npm run prisma:generate    # Generate Prisma client
npm run start:prod         # Build and start production server
```

### Frontend Development
```bash
cd frontend
npm install                # Install dependencies
npm start                  # Start development server on localhost:3000
npm run build             # Create production build
npm test                  # Run Jest tests with custom config
```

### Database
```bash
docker-compose up -d       # Start PostgreSQL container
docker-compose down        # Stop PostgreSQL container
```

Database connection details:
- Host: localhost:5432
- User: LTIdbUser  
- Password: D1ymf8wyQEGthFR1E9xhCq
- Database: LTIdb

## Architecture

### Backend (Port 3010)
- Express server with TypeScript
- Prisma ORM with PostgreSQL
- Basic User model with id, email, name fields
- Error handling middleware
- Single root endpoint returning "Hola LTI!"

### Frontend (Port 3000)
- Standard Create React App structure
- TypeScript configuration
- Basic React component setup
- Jest testing configuration

### Key Files
- `backend/src/index.ts`: Main server entry point with Express app and Prisma client
- `backend/prisma/schema.prisma`: Database schema with User model
- `frontend/src/App.tsx`: Main React component
- Both directories have their own package.json with specific scripts and dependencies

## Testing
- Backend: Jest with ts-jest preset
- Frontend: Jest with custom jest.config.js configuration
- Both environments support TypeScript testing