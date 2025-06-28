# MyOKR App

This is a modern OKR (Objectives and Key Results) management platform with a React frontend and Node.js/Express backend connected to a PostgreSQL database.

## Project Structure

- `backend/`: Node.js Express backend API
- `src/`: React frontend source code
- `index.html`: Frontend entry HTML file
- `backend/schema.sql`: PostgreSQL database schema

## Prerequisites

- Node.js (v16+ recommended)
- PostgreSQL database

## Setup Instructions

### Backend

1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. Update `db.js` with your PostgreSQL credentials:
   ```js
   const pool = new Pool({
     user: 'your_pg_user',
     host: 'localhost',
     database: 'okr_db',
     password: 'your_pg_password',
     port: 5432,
   });
   ```

4. Create the PostgreSQL database and tables:
   - Connect to your PostgreSQL server and create a database named `okr_db` (or your preferred name).
   - Run the SQL commands in `schema.sql` to create the required tables.

5. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend

1. Navigate to the root project directory:
   ```bash
   cd ..
   ```

2. Install frontend dependencies:
   ```bash
   npm install
   ```

3. Start the frontend development server:
   ```bash
   npm run dev
   ```

4. To build the frontend for production:
   ```bash
   npm run build
   ```

## Usage

- The backend API runs on port 4000 by default.
- The frontend runs on port 5173 by default (Vite dev server).
- Currently, the frontend uses mock data and does not call the backend API.

## Uploading to GitHub

1. Initialize a git repository (if not already initialized):
   ```bash
   git init
   ```

2. Add all files:
   ```bash
   git add .
   ```

3. Commit the changes:
   ```bash
   git commit -m "Initial commit of MyOKR App"
   ```

4. Create a new repository on GitHub.

5. Add the remote repository URL:
   ```bash
   git remote add origin https://github.com/yourusername/your-repo-name.git
   ```

6. Push the code to GitHub:
   ```bash
   git push -u origin main
   ```

Replace `yourusername` and `your-repo-name` with your GitHub username and repository name.

---

If you need help with any of these steps or want me to assist with integrating the frontend with the backend API, please let me know.
