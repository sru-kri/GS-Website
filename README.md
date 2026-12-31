# GreenSphere — Eco Sustainability Club

**Official Website of GreenSphere | Indira Gandhi Delhi Technical University for Women (IGDTUW)**

GreenSphere is the Eco Sustainability Club of Indira Gandhi Delhi Technical University for Women (IGDTUW). The club focuses on promoting environmental awareness, sustainability, and responsible environmental practices.

This repository contains the development of the GreenSphere website — a centralized digital platform to showcase the society, its initiatives, events, activities, gallery, and team.

---

## About the Project

The GreenSphere website is being developed to establish a strong digital presence for the society and make its activities accessible to students, faculty members, collaborators, and visitors.

The platform aims to:

- Introduce GreenSphere and its purpose.
- Showcase the club's mission, vision, and objectives.
- Highlight sustainability initiatives and activities.
- Maintain a visual record of events through an organized gallery.
- Display team members across different tenures.
- Encourage students to participate in environmental activities.
- Provide an administrative interface for managing website content.

The project is being developed in stages, beginning with the frontend interface, followed by backend integration and additional interactive features.

---

## Website Sections

| Section | Description | Status |
|---|---|---|
| Home | Introduction, focus areas, activities, and navigation to important sections. | Implemented |
| About Us | Introduction to GreenSphere and its work. | Implemented |
| Mission | Explains the mission and commitments of the club. | Implemented |
| Vision | Presents the club's long-term vision and goals. | Implemented |
| Objectives | Highlights the club's key objectives. | Implemented |
| Events & Activities | Section for showcasing events and activities. | Frontend implemented |
| Initiatives | Highlights sustainability focus areas and initiatives. | Frontend implemented |
| Gallery | Event albums, photographs, and individual album pages. | Frontend implemented |
| Our Team | Displays team members organized by tenure. | Frontend implemented |
| Get Involved | Introduces volunteering and participation opportunities. | Frontend implemented |
| Admin Dashboard | Interface for administrative content management. | Backend integration pending |

### Gallery

The Gallery is organized into individual event albums rather than displaying every photograph together.

Current frontend functionality includes:

- Event album cards with cover photographs.
- Individual pages for each album.
- Multiple photographs within an album.
- Image lightbox for viewing photographs.
- Previous and next photo navigation.
- Keyboard navigation and closing controls.
- Search and tenure-based filtering.

### Our Team

The Team section organizes leadership and members according to their respective club tenures.

Current functionality includes:

- Expandable tenure sections.
- Member cards displaying names and roles.
- Profile photographs with circular presentation.
- Academic branch and year information.
- Newer tenures displayed before older tenures.

### Get Involved

The Get Involved section introduces ways students can contribute to GreenSphere through volunteering, participating in events, sharing ideas, and spreading awareness.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React.js | Building reusable and interactive UI components. |
| Vite | Frontend development server and build tool. |
| JavaScript | Implementing frontend functionality. |
| CSS | Styling, layouts, and responsive design. |
| React Router | Navigation between website pages. |
| Lucide React | Icons and visual elements. |

### Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime for backend development. |
| Express.js | Backend server and REST API development. |
| MongoDB | Database for storing website information. |
| Mongoose | MongoDB object modelling and database operations. |

### Authentication and Security

| Package | Purpose |
|---|---|
| bcryptjs | Password hashing. |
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
| GitHub | Repository hosting and collaboration. |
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
│   │       ├── team/
│   │       └── ...
│   │
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   └── Footer.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Events.jsx
│   │   │   ├── Gallery.jsx
│   │   │   ├── GalleryAlbum.jsx
│   │   │   ├── Team.jsx
│   │   │   ├── Initiatives.jsx
│   │   │   ├── GetInvolved.jsx
│   │   │   ├── Mission.jsx
│   │   │   ├── Vision.jsx
│   │   │   ├── Objectives.jsx
│   │   │   ├── AdminLogin.jsx
│   │   │   └── AdminDashboard.jsx
│   │   │
│   │   ├── data/
│   │   │   ├── galleryAlbums.js
│   │   │   └── teamMembers.js
│   │   │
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
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

*Note: The structure above is an overview of the project. Individual files and folders may evolve as development progresses.*

---

## Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure the following software is installed:

| Software | Purpose |
|---|---|
| Node.js | Runs JavaScript and development tools. |
| npm | Installs and manages dependencies. |
| Git | Version control. |
| Visual Studio Code | Code editor. |
| Web Browser | Website testing. |
| MongoDB Atlas | Cloud database for backend integration. |

Verify the installations:

```bash
node -v
npm -v
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/sru-kri/GS-Website.git
cd GS-Website
```

### 2. Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal. The default Vite URL is usually:

```text
http://localhost:5173/
```

Keep the terminal running while working on the website.

### 3. Backend Setup

Open a second terminal and navigate to the backend folder from the project root:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the backend folder when configuring the backend environment.

Example configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Replace the placeholder values with the actual configuration.

Start the backend:

```bash
npm run dev
```

The backend health-check endpoint can be tested at:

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

**Important:** The backend health-check confirms that the server is running. It does not mean that all website pages are already connected to MongoDB or that all content-management features are operational.

### 4. MongoDB Configuration

The project is intended to use MongoDB Atlas for cloud database storage.

Basic setup:

1. Visit https://www.mongodb.com/cloud/atlas/.
2. Create an account or sign in.
3. Create a database deployment.
4. Configure database access credentials.
5. Configure network access.
6. Obtain the MongoDB connection string.
7. Add the connection string to `MONGODB_URI` in `backend/.env`.

MongoDB-backed website functionality will be integrated as backend development progresses.

---

## Running the Complete Project

The frontend and backend run independently.

**Terminal 1 — Frontend**

```bash
cd frontend
npm install
npm run dev
```

**Terminal 2 — Backend**

```bash
cd backend
npm install
npm run dev
```

Keep both terminals running during development.

---

## Development Roadmap

The project is being developed in the following stages:

### Phase 1 — Frontend Development

- [x] Initial project structure.
- [x] React and Vite setup.
- [x] Navbar and footer.
- [x] Homepage.
- [x] About section.
- [x] Mission, vision, and objectives pages.
- [x] Events page.
- [x] Initiatives page.
- [x] Gallery with individual album pages.
- [x] Team section with tenure-based organization.
- [x] Get Involved page.
- [ ] Final frontend polishing.
- [ ] Responsive design verification.
- [ ] Replace temporary photographs with official photographs.

### Phase 2 — Backend Development

- [x] Initial backend setup.
- [x] Express server configuration.
- [x] Backend health-check API.
- [ ] MongoDB integration.
- [ ] Database models and schemas.
- [ ] API development.
- [ ] Admin authentication.
- [ ] Image upload handling.
- [ ] Admin dashboard integration.
- [ ] Frontend and backend integration.

### Phase 3 — Additional Features

- [ ] Eco Quiz.
- [ ] Sustainability challenges.
- [ ] Event calendar.
- [ ] Green Journal.
- [ ] Environmental impact dashboard.
- [ ] Additional interactive sustainability features.

### Phase 4 — Testing and Deployment

- [ ] Functional testing.
- [ ] Responsive testing.
- [ ] Backend and API testing.
- [ ] Security checks.
- [ ] Production deployment.

---

## Git and Contribution Guidelines

Development is managed using Git and GitHub.

### Branching Strategy

| Branch | Purpose |
|---|---|
| `main` | Stable project version. |
| `feature/*` | Development of new features. |
| `fix/*` | Bug fixes. |
| `docs/*` | Documentation updates. |

### Contribution Guidelines

1. Pull the latest changes before starting work.
2. Work on the appropriate feature branch.
3. Avoid making direct changes to `main`.
4. Use meaningful commit messages.
5. Test changes before pushing.
6. Push changes to GitHub.
7. Create a pull request when changes are ready to be merged.

### Important Git Practices

- Do not upload `node_modules` to GitHub.
- Keep `package.json` and `package-lock.json` committed.
- Never commit `.env` files containing actual credentials.
- Use `.env.example` to document required environment variables.
- Coordinate changes with other contributors.

---

## Useful Commands

| Command | Description |
|---|---|
| `npm install` | Installs project dependencies. |
| `npm run dev` | Starts the development server. |
| `npm start` | Starts the backend using Node.js directly, if configured. |
| `npm run build` | Builds the frontend for production. |
| `npm list --depth=0` | Displays installed top-level packages. |
| `git status` | Displays the current Git working-tree status. |
| `git pull` | Retrieves changes from the remote repository. |
| `git push` | Pushes local commits to the remote repository. |
| `Ctrl + C` | Stops a running development server. |

---

## Organization

**GreenSphere — Eco Sustainability Club**
Indira Gandhi Delhi Technical University for Women (IGDTUW)
