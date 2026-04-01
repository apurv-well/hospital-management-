# Hospital Management System

A full-stack web application for managing hospital operations, built with Node.js, Express, MySQL, HTML, CSS, and plain JavaScript.

## Features
- Role-based Access Control (Admin, Doctor, Patient)
- Secure JWT Authentication
- Responsive UI Design
- Admin Dashboard to view stats
- Patient and Doctor portals

## Database Setup
1. Make sure you have XAMPP/WAMP or MySQL Server installed.
2. Start MySQL service.
3. Open a tool like phpMyAdmin or run the MySQL CLI.
4. Execute the SQL commands provided in `database/schema.sql` to generate the database and tables.

## Backend Setup (Node.js)
1. Navigate to the `backend` folder via terminal:
   ```bash
   cd backend
   ```
2. Install the necessary dependencies:
   ```bash
   npm install
   ```
3. Update `.env` file credentials if your MySQL password/username is different from the default.
4. Start the server:
   ```bash
   npm start
   ```
   > Server will run on http://localhost:5000

## Frontend Setup
1. The frontend consists of static HTML, CSS, and JS files.
2. You can simply open `frontend/index.html` in your web browser.
3. Alternatively, you can use an extension like **Live Server** in VS Code to run the frontend.

## API Endpoints Overview
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate a user and issue JWT
- `GET /api/admin/stats` - Fetch simple counting stats for admin dashboard

## Deployment (Free Hosting)
### Backend (Render / Railway)
1. Push your code to a GitHub repository.
2. Create an account on [Render.com](https://render.com/).
3. Create a **Web Service** and connect your GitHub repo.
4. Set the Build Command to `npm install` and Start Command to `npm start`.
5. Add your `.env` variables under the Environment section on Render.
6. Note: To use Render, you will need a remote MySQL database such as PlanetScale, Supabase, or freesqldatabase.com. Update your `.env` with the remote DB credentials.

### Frontend (Netlify / GitHub Pages)
1. Go to [Netlify.com](https://netlify.com/) or Vercel.
2. Drag and drop the `frontend` folder to deploy it directly, or link your GitHub repo and set the publish directory to `frontend`.
3. In `frontend/login.html` and `frontend/register.html`, change `http://localhost:5000` to your new deployed backend URL before publishing!
