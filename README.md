# SkillBridge — Skill Gap Mapping Platform

> Real-time intelligence platform that maps the gap between education and industry skill demands.

## 🚀 Tech Stack
- **Frontend**: HTML, CSS, JavaScript, Tailwind CSS, Chart.js
- **Backend**: Node.js, Express.js
- **Database**: MongoDB + Mongoose

---

## 📁 Project Structure

```
skillgap/
├── server.js              # Express server entry point
├── .env                   # Environment variables
├── package.json
├── models/
│   ├── Skill.js           # Skill schema (demand, supply, gap scores)
│   ├── Job.js             # Job postings schema
│   ├── Course.js          # Courses/certifications schema
│   └── User.js            # User profile schema
├── routes/
│   ├── skills.js          # Skills CRUD + aggregations
│   ├── jobs.js            # Jobs CRUD + skill demand analysis
│   ├── courses.js         # Courses + recommendation engine
│   ├── users.js           # User management
│   └── analysis.js        # Core gap analysis engine
├── data/
│   └── seed.js            # Database seeder with sample data
└── public/
    ├── index.html         # Landing page
    └── pages/
        ├── dashboard.html # Analytics dashboard with charts
        ├── analyze.html   # Interactive skill gap analyzer
        ├── courses.html   # Course browser with filters
        └── trends.html    # Market trends by sector
```

---

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js (v18+)
- MongoDB (local or MongoDB Atlas)

### 2. Install Dependencies
```bash
cd skillgap
npm install
```

### 3. Configure Environment
Edit `.env`:
```
PORT=3000
MONGODB_URI=mongodb://localhost:27017/skillgap
```

For MongoDB Atlas, replace with:
```
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/skillgap
```

### 4. Seed the Database
```bash
npm run seed
```
This populates the DB with 24 skills, 11 jobs, and 12 courses.

### 5. Start the Server
```bash
npm start
# OR for development with auto-restart:
npm run dev
```

### 6. Open the App
Navigate to: **http://localhost:3000**

---

## 🔑 Key Features

### 1. Skill Gap Analyzer (`/analyze`)
- Select your **target sector** (AI/ML, Cybersecurity, Data Science, etc.)
- Click to select your **current skills**
- Get an instant **readiness score** with circular progress indicator
- See your **missing skills** highlighted in red
- Get **personalized course recommendations** to close gaps

### 2. Live Dashboard (`/dashboard`)
- Real-time stats (skills tracked, jobs, courses)
- **Bar chart**: Gap score by sector
- **Radar chart**: Demand vs. supply comparison
- Trending skills leaderboard

### 3. Market Trends (`/trends`)
- Deep-dive into each sector
- **Demand vs. Supply** side-by-side comparison
- **Growth rate** visualization
- Live job openings with salary data

### 4. Course Browser (`/courses`)
- Filter by sector and type (Course, Certification, Micro-credential, Bootcamp)
- See ratings, duration, price, and enrollment counts

---

## 📡 REST API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/skills` | Get all skills (filter by category, trending) |
| GET | `/api/skills/top-gaps` | Top 10 highest gap skills |
| GET | `/api/skills/by-category` | Aggregated gap by category |
| GET | `/api/jobs` | Job listings (filter by sector, experience) |
| GET | `/api/jobs/skill-demand` | Most demanded skills across all jobs |
| GET | `/api/courses` | All courses (filter by sector, type, skill) |
| POST | `/api/courses/recommend` | Recommend courses for missing skills |
| GET | `/api/users` | List users |
| POST | `/api/users` | Create user profile |
| POST | `/api/analysis/gap` | **Core: Skill gap analysis** |
| GET | `/api/analysis/summary` | Dashboard summary stats |
| GET | `/api/analysis/trends/:sector` | Sector deep-dive data |

---

## 🏆 Hackathon Highlights

- **Real-time gap scoring**: Compares your skills vs. live job market data
- **Readiness score**: Animated circular indicator shows your % job readiness
- **Smart recommendations**: Courses surface based on YOUR specific missing skills
- **Sector intelligence**: Growth rates, salary boosts, trending flags per skill
- **Scalable architecture**: Mongoose aggregation pipelines for analytics
- **Production-ready**: Environment config, error handling, seeded data

---

## 👥 Team

Built at Hackathon — Problem Statement #2: Skill Gap Mapping Between Education & Industry
