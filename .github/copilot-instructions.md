LinkedIn Clone - AI Agent Instructions
Project Overview

This is a MERN stack LinkedIn clone with separate frontend/ (React.js) and backend/ (Node.js/Express) directories. The project implements social networking features including user authentication, profiles, posts, connections, and file uploads.
Architecture

    Frontend: React.js (built with Vite or Create React App), utilizing React Router DOM for client-side navigation.

    Backend: Node.js with Express and Mongoose.

    Database: MongoDB Atlas (connection string in root .env).

    File Uploads: Multer middleware configured on the Express backend for handling profile pictures and post media.

Key Directories

    frontend/src/ - React components, hooks, contexts, and views/pages.

    backend/ - Express server entry point (server.js or app.js).

    backend/models/ - Mongoose schemas for data models.

    backend/routes/ - Express routing for handling endpoints.

    backend/public/uploads/ - Target storage folder for uploaded static media files.

    Root .env - Contains global configurations, including the MongoDB connection string.

Development Workflows

    Frontend: cd frontend && npm run dev (or npm start, depending on your build tool).

    Backend: cd backend && npm run dev (configured to use nodemon for auto-restarts).

    Database: Clean separate connection using Mongoose inside the backend server initialization.

Code Patterns

    API Requests: The frontend uses axios or native fetch to make asymmetric HTTP requests directly to the backend URL (e.g., http://localhost:5000/api/...).

    Routing:

        Frontend: Standard client-side routing via react-router-dom.

        Backend: RESTful API route endpoints managed via express.Router().

    Models: Create Mongoose schemas in backend/models/ for User, Post, and Connection entities.

    Authentication: Cross-origin, JWT-based state authentication with secure registration, login, and token verification middleware on the server.

    File Handling: Multer middleware processes files entirely on the backend, storing them locally in backend/public/uploads/ and exposing them as static files via:
    JavaScript

    app.use('/uploads', express.static('public/uploads'));

Implementation Priorities

    Initialize the Node project inside backend/, set up the Express server, and configure CORS to allow requests from your React frontend.

    Create Mongoose models for core entities (User, Post, Connection).

    Implement authentication routes (register, login, JWT issuance and verification middleware).

    Build profile CRUD operations on the backend integrated with Multer for picture uploads.

    Add connection request/accept handling functionality.

    Implement post creation routes with media processing capability.

Environment Setup

    MongoDB connection: mongodb+srv://[credentials]@apnaproconnect.qv3rmgp.mongodb.net/

    Backend Core Dependencies: express, mongoose, multer, jsonwebtoken, bcryptjs, cors, dotenv

    Frontend Core Dependencies: react, react-dom, react-router-dom, axios

Common Patterns

    Use async/await blocks with try/catch for database operations.

    Implement global central error-handling middleware for Express API routes.

    Store uploaded files in the server's filesystem and save the relative path reference string in the database.

    Use environment variables for sensitive server configs (kept locally inside .env files and never committed to version control).

    Reference Linkedin topics.txt for the overarching feature roadmap and implementation milestones.
