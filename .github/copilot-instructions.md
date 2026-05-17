# LinkedIn Clone - AI Agent Instructions

## Project Overview
This is a MERN stack LinkedIn clone with separate `frontend/` (Next.js) and `backend/` (Node.js/Express) directories. The project implements social networking features including user authentication, profiles, posts, connections, and file uploads.

## Architecture
- **Frontend**: Next.js 15.5.0 with Pages Router, React 19.1.0
- **Backend**: Node.js with Express and Mongoose (currently minimal setup)
- **Database**: MongoDB Atlas (connection string in root `.env`)
- **File Uploads**: Multer for profile pictures and post media

## Key Directories
- `frontend/src/pages/` - Next.js pages and API routes
- `backend/` - Express server (to be implemented)
- Root `.env` - Contains MongoDB connection string

## Development Workflows
- **Frontend**: `cd frontend && npm run dev` (starts on http://localhost:3000)
- **Backend**: Not yet implemented - will need `npm install` and server setup
- **Database**: Uses Mongoose models for user profiles, posts, connections

## Code Patterns
- **API Routes**: Use Next.js API routes in `frontend/src/pages/api/` for initial development
- **Models**: Create Mongoose schemas in `backend/models/` for User, Post, Connection entities
- **Authentication**: Implement JWT-based auth with registration/login endpoints
- **File Handling**: Use Multer middleware for profile picture uploads to `/api/upload`
- **Profile Management**: GET/PUT endpoints for user profiles with picture updates

## Implementation Priorities
1. Set up Express server in `backend/` with basic middleware
2. Create Mongoose models for core entities (User, Post, Connection)
3. Implement authentication routes (register, login, JWT verification)
4. Build profile CRUD operations with Multer file uploads
5. Add connection request functionality
6. Implement post creation with media uploads

## Environment Setup
- MongoDB connection: `mongodb+srv://[credentials]@apnaproconnect.qv3rmgp.mongodb.net/`
- Install backend dependencies: `express`, `mongoose`, `multer`, `jsonwebtoken`, `bcryptjs`
- Frontend dependencies are already configured

## Common Patterns
- Use async/await for database operations
- Implement error handling middleware for API routes
- Store uploaded files in `public/uploads/` directory
- Use environment variables for sensitive data (already set up in `.env`)

Reference `Linkedin topics.txt` for feature roadmap and implementation order.