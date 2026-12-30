# GreenSphere – Eco Sustainability Club

**Official Website of GreenSphere | IGDTUW**

GreenSphere is the Eco Sustainability Club of Indira Gandhi Delhi Technical University for Women (IGDTUW), dedicated to promoting environmental awareness, sustainability and responsible environmental practices.

This repository contains the development of the official GreenSphere website, a centralized digital platform to showcase the society's initiatives, events, activities, achievements and team.

---

## Project Overview

The GreenSphere website aims to establish a strong online presence for the society and make its activities accessible to students, faculty members, collaborators and visitors.

The platform will provide information about the society, highlight its sustainability initiatives, document events, showcase its members and encourage students to participate in environmental activities.

It will also feature a secure admin dashboard through which authorized administrators can manage website content without directly modifying the source code.

## Objectives

- Establish an official digital presence for GreenSphere.
- Showcase environmental initiatives and sustainability activities.
- Maintain records of upcoming and past events.
- Display society members and team information.
- Create a centralized gallery of society activities.
- Encourage student participation and volunteering.
- Provide an administrative interface for website content management.

---

## Website Features

The website is planned to include the following sections:

| Section | Description |
|---|---|
| Home | Introduction, highlights, announcements and latest updates. |
| About Us | Information about GreenSphere, its activities and domains. |
| Mission & Vision | Society's mission, vision and objectives. |
| Events & Activities | Information about upcoming and completed events. |
| Gallery | Photographs and visual documentation of society activities. |
| Our Team | Faculty coordinators, office bearers and team members. |
| Initiatives & Impact | Sustainability campaigns and environmental initiatives. |
| Get Involved | Opportunities for volunteering and participation. |
| Admin Dashboard | Secure management of website content. |

### Admin Dashboard

The administrative dashboard is intended to provide authorized administrators with the ability to:

- Add, edit and delete events.
- Manage upcoming and past events.
- Upload and organize gallery images.
- Add and update team member information.
- Manage website announcements and content.
- View and manage membership or volunteer registrations.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building reusable and interactive user interface components. |
| Vite | Frontend development server and build tool. |
| JavaScript | Implementing frontend functionality. |
| CSS | Styling and responsive layouts. |
| Lucide React | Icons and visual elements. |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for backend development. |
| Express.js | Building the backend server and REST APIs. |
| MongoDB | Database for storing website information. |
| Mongoose | MongoDB object modelling and database operations. |

### Authentication & Security

| Package | Purpose |
|---|---|
| bcryptjs | Secure password hashing. |
| jsonwebtoken | Token-based authentication. |
| dotenv | Managing environment variables. |
| cors | Enabling communication between frontend and backend. |

### File Handling

| Package | Purpose |
|---|---|
| multer | Handling image and file uploads. |

### Development Tools

| Tool | Purpose |
|---|---|
| Git | Version control. |
| GitHub | Repository hosting and team collaboration. |
| Visual Studio Code | Code editor. |
| npm | Package and dependency management. |
| Nodemon | Automatically restarting the backend during development. |

---

## Project Structure

```text
GS-Website/
│
├── frontend/
│   ├── public/
│   │   └── images/
│   │       ├── events/
│   │       └── team/
│   │
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── styles.css
│   │
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── uploads/
│   ├── server.js
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

---

# Getting Started

Follow these instructions to set up and run the project on your local machine.

## 1. Prerequisites

Before starting, make sure the following software is installed:

| Software | Recommended Version | Purpose |
|---|---|---|
| Node.js | 20 or above | Runs JavaScript and the development tools. |
| npm | Bundled with Node.js | Installs and manages dependencies. |
| Git | Latest stable version | Version control and collaboration. |
| Visual Studio Code | Latest stable version | Code editor. |
| MongoDB Atlas | Cloud database | Stores website data. |
| Web Browser | Latest version | Website testing. |

### Verify Installation

Open the VS Code terminal and run:

```bash
node -v
npm -v
git --version
```

If the commands display version numbers, the installations are successful.

### Software Downloads

- Node.js: https://nodejs.org/
- Git: https://git-scm.com/
- Visual Studio Code: https://code.visualstudio.com/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas/

---

## 2. Clone the Repository

Open a terminal and navigate to the location where you want to save the project.

Run:

```bash
git clone <repository-url>
```

Navigate into the project directory:

```bash
cd GS-Website
```

Replace `<repository-url>` with the actual GitHub repository URL.

---

## 3. Frontend Setup

The frontend is built using React and Vite.

### Step 1: Navigate to the frontend folder

```bash
cd frontend
```

### Step 2: Install dependencies

```bash
npm install
```

**What does this command do?**

The `npm install` command reads the `package.json` file and automatically downloads all the required packages into a folder called `node_modules`.

The frontend dependencies include:

| Package | Purpose |
|---|---|
| react | Builds the user interface. |
| react-dom | Renders React components in the browser. |
| lucide-react | Provides icons. |
| vite | Runs the development server and builds the application. |
| @vitejs/plugin-react | Integrates React with Vite. |

You do not need to install these packages individually. They are installed automatically through `npm install`.

### Step 3: Start the frontend

```bash
npm run dev
```

Vite will display a local development URL in the terminal, usually:

```text
http://localhost:5173/
```

Open the displayed URL in your browser to view the website.

Keep the terminal running while developing.

---

## 4. Backend Setup

The backend is developed using Node.js and Express.js.

### Step 1: Open a new terminal

Keep the frontend terminal running.

Open another terminal in VS Code and navigate to the backend directory:

```bash
cd backend
```

### Step 2: Install dependencies

```bash
npm install
```

This command automatically installs all packages listed in `backend/package.json`.

### Step 3: Understand the backend dependencies

| Package | Purpose |
|---|---|
| express | Creates the backend server and handles API requests. |
| mongoose | Connects Node.js with MongoDB and manages database models. |
| cors | Allows frontend and backend communication. |
| dotenv | Loads environment variables from the `.env` file. |
| bcryptjs | Hashes passwords securely. |
| jsonwebtoken | Creates and verifies authentication tokens. |
| multer | Handles image and file uploads. |
| nodemon | Automatically restarts the backend server when code changes are saved. |

**Note:** Nodemon is a development dependency. It is used during development and is not required to run the backend in production.

You do not need to install these packages separately. Running `npm install` installs all dependencies already listed in the backend's `package.json`.

### Step 4: Configure environment variables

Inside the backend folder, create a file named `.env`.

Add the following configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with the actual project configuration.

**Important:**

- Never upload the actual `.env` file to GitHub.
- Never expose database credentials or secret keys.
- Use `.env.example` as a reference for the required variable names.
- Keep the actual credentials private.

### Step 5: Start the backend

Run:

```bash
npm run dev
```

Expected output:

```text
GreenSphere server running on port 5000
```

The backend will be available at:

```text
http://localhost:5000
```

### Step 6: Verify the backend

Open the following URL in your browser:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "success": true,
  "message": "GreenSphere API is working!"
}
```

If this response appears, the backend health-check API is working correctly.

---

## 5. MongoDB Database Setup

MongoDB will be used to store the website's information.

The project plans to use MongoDB Atlas, a cloud-hosted MongoDB database service.

### Basic Setup

1. Visit https://www.mongodb.com/cloud/atlas/
2. Create an account or sign in.
3. Create a database deployment.
4. Configure database access credentials.
5. Configure the network access list to allow your development machine.
6. Obtain the MongoDB connection string.
7. Add the connection string to `MONGODB_URI` in `backend/.env`.

The database connection will become active after MongoDB integration is implemented in the backend.

---

## 6. Running the Complete Project

The frontend and backend run independently, so two terminals are required.

### Terminal 1 – Frontend

From the project root:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed by Vite.

### Terminal 2 – Backend

From the project root, open another terminal:

```bash
cd backend
npm install
npm run dev
```

Keep both terminals running during development.

---

## 7. Useful Development Commands

| Command | Description |
|---|---|
| `npm install` | Installs the dependencies listed in package.json. |
| `npm run dev` | Starts the development server. |
| `npm start` | Starts the backend using Node.js directly. |
| `npm list --depth=0` | Displays installed top-level packages. |
| `npm run build` | Builds the frontend for production. |
| `Ctrl + C` | Stops the running development server. |

---

## 8. Common Issues and Troubleshooting

### Issue 1: npm is not recognized

**Reason:** Node.js may not be installed correctly or the terminal may not have refreshed its PATH.

**Solution:**
- Install Node.js.
- Restart VS Code.
- Verify the installation using `node -v` and `npm -v`.

### Issue 2: Cannot find module

**Reason:** Required dependencies may not have been installed.

**Solution:**

Run the following command inside the relevant frontend or backend folder:

```bash
npm install
```

### Issue 3: Port already in use

**Reason:** Another application may already be using the required port.

**Solution:**
- Stop the other process if appropriate.
- Alternatively, configure the application to use another available port.

### Issue 4: MongoDB connection error

**Reason:** The connection string, credentials or network access configuration may be incorrect.

**Solution:**
- Verify the MongoDB connection string.
- Check database access credentials.
- Verify the Atlas network access list.

### Issue 5: Backend URL is not opening

**Reason:** The backend server may not be running.

**Solution:**

Navigate to the backend directory and execute:

```bash
npm run dev
```

Keep the terminal running and retry the URL.

---

## 9. Git and Contribution Guidelines

Development is managed through Git and GitHub.

### Branching Strategy

- `main` – Stable project version.
- `feature/*` – New feature development.
- `fix/*` – Bug fixes.
- `docs/*` – Documentation changes.

### Contribution Rules

1. Always pull the latest changes before starting work.
2. Create a separate branch for your assigned task.
3. Avoid making direct changes to `main`.
4. Use meaningful commit messages.
5. Test your changes before pushing.
6. Push your branch to GitHub.
7. Create a pull request for merging into `main`.

### Important Git Practices

- Do not upload `node_modules` to GitHub.
- Keep `package.json` and `package-lock.json` committed.
- Never commit `.env` files containing actual credentials.
- Do not overwrite another contributor's work without coordination.

---

## 10. Project Development Status

- [x] Initial project structure
- [x] Frontend project initialization
- [x] Frontend dependencies installed
- [x] Backend project initialization
- [x] Backend dependencies installed
- [x] Express server configuration
- [x] Backend health-check API
- [ ] MongoDB integration
- [ ] Website UI development
- [ ] Responsive design implementation
- [ ] Admin authentication
- [ ] Admin dashboard
- [ ] Content management APIs
- [ ] Frontend and backend integration
- [ ] Testing
- [ ] Deployment

---

## Organization

**GreenSphere – Eco Sustainability Club**  
Indira Gandhi Delhi Technical University for Women (IGDTUW)