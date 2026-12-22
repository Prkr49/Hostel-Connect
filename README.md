# 🏠 HostelConnect

> 🚀 **Status:** Production Ready | Live Demo Available

A full-stack **MERN Hostel Management System** that simplifies hostel operations through complaint management, notice management, and secure role-based authentication for students and administrators.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=node.js&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/Auth-JWT-orange)
![Tailwind CSS](https://img.shields.io/badge/UI-TailwindCSS-38BDF8?logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Frontend-Vercel-black?logo=vercel)
![Render](https://img.shields.io/badge/Backend-Render-46E3B7)
![License](https://img.shields.io/badge/License-MIT-yellow)


---

# 📖 About the Project

HostelConnect is a full-stack hostel management platform built using the **MERN Stack** to digitize hostel operations and improve communication between students and hostel administrators.

The platform allows students to raise complaints, track their complaint status, and view hostel notices, while administrators can efficiently manage complaints and publish important announcements through dedicated dashboards.

Complaints are automatically analyzed by the **Google Gemini API** on submission: Gemini assigns a category and priority, writes a short summary, explains the priority, and suggests an action for the admin. Urgent safety issues are flagged as Critical, administrators can manually override any AI classification, and complaint submission still succeeds if Gemini is unavailable.

The project demonstrates practical full-stack development skills including REST API development, JWT authentication, MongoDB integration, AI-assisted triage, responsive frontend development, and cloud deployment.

---

# ✨ Features

## 👨‍🎓 Student

- User Registration & Login
- Secure JWT Authentication
- Student Dashboard
- Raise Hostel Complaints (auto-classified by Gemini)
- Track Complaint Status
- View Hostel Notices
- Responsive Dashboard

## 👨‍💼 Administrator

- Admin Dashboard with AI Complaint Triage
- View All Complaints with AI Category & Priority
- Override AI Category & Priority Manually
- View AI Summary, Priority Reason & Suggested Action
- Update Complaint Status
- Create & Manage Notices
- Dashboard Statistics

## 🤖 AI Complaint Classification

- Categories: Plumbing, Electrical, Cleaning, Internet, Maintenance, Furniture, Other
- Priorities: Critical, High, Medium, Low (urgent safety issues always receive Critical)
- Structured JSON output validated before saving to MongoDB
- Graceful fallback: complaints are saved even if Gemini fails or is unconfigured

## 🔒 Security

- JWT Authentication
- Password Hashing using bcryptjs
- Protected Routes
- Role-Based Authorization

---

# 🛠️ Tech Stack

### Frontend

- React
- Vite
- Tailwind CSS
- Axios
- React Router

### Backend

- Node.js
- Express.js
- Google Gemini API (`@google/genai`)

### Database

- MongoDB Atlas
- Mongoose

### Authentication

- JWT
- bcryptjs

### Deployment

- Vercel (Frontend)
- Render (Backend)

---


# 📁 Project Structure

```text
HostelConnect
│
├── backend
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── services
│   ├── utils
│   └── server.js
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── screenshots
├── README.md
├── LICENSE
├── .env.example
└── .gitignore
```

---

# ⚙️ Installation

### 1. Clone the Repository

```bash
git clone (https://github.com/Prkr49/Hostel-Connect)
```

### 2. Install Dependencies

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd ../frontend
npm install
```

### 3. Configure Environment Variables

Copy the example environment file and create your own `.env` file.

```bash
cp .env.example .env
```

Update the values according to your local environment.

### 4. Run the Project

Backend

```bash
cd backend
npm run dev
```

Frontend

```bash
cd frontend
npm run dev
```

---

# 🔑 Environment Variables

The project includes a `.env.example` file.

Configure the following variables before running the project.

### Backend

- `PORT`
- `MONGO_URI`
- `JWT_SECRET`
- `GEMINI_API_KEY` (required for AI classification; complaints still submit without it)
- `GEMINI_MODEL` (optional, defaults to `gemini-3.6-flash`)

### Frontend

- `VITE_API_URL`

---

# 🤖 AI Classification API

- `POST /complaints` (student): sends `title` and `description` to Gemini and stores the validated result in `aiAnalysis` alongside the complaint. `status` is never set by AI.
- `PATCH /complaints/:id/ai-analysis` (admin): `{ "category": "maintenance", "priority": "low" }` overrides the AI classification, records `source: "manual"`, `overriddenBy`, and `overriddenAt`, and leaves `status` unchanged.
- `POST /api/ai/analyze-complaint` (authenticated): returns a Gemini classification without creating a complaint.

---

# 🚀 Future Improvements

- Email Notifications
- File Attachments for Complaints
- Search & Filtering
- Dashboard Analytics


