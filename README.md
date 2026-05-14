# CareerForge AI

CareerForge AI is a full-stack AI-powered career preparation platform that helps users analyze their resumes against target job descriptions, identify skill gaps, generate interview preparation reports, and create ATS-friendly resumes tailored for specific roles.

The project is built using the MERN stack with AI integration using Google Gemini AI.

---

# 🚀 Features

## Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Cookie-based Session Handling
- Token Blacklisting for Logout

---

## AI-Powered Interview Preparation
- Resume Parsing (PDF)
- Job Description Analysis
- AI-generated Interview Reports
- Technical / Domain-specific Questions
- Behavioral Questions
- Skill Gap Detection
- Personalized Preparation Plans

---

## AI Resume Builder
- Resume Optimization based on Target Job
- ATS-friendly Resume Generation
- AI-based Skill & Profile Gap Analysis
- Resume PDF Generation using Puppeteer

---

## Frontend Features
- React Context API State Management
- Protected Routing
- Modular Feature-based Architecture
- SCSS Styling
- Axios API Integration

---

# 🛠️ Tech Stack

## Frontend
- React.js
- Vite
- React Router DOM
- Axios
- Context API
- SCSS

---

## Backend
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- JWT Authentication
- Multer
- Puppeteer
- pdf-parse
- Zod Validation

---

## AI Integration
- Google Gemini AI (`@google/genai`)

---

# 📂 Project Structure

```text
CareerForge AI/
├─ Backend/
│  ├─ src/
│  │  ├─ config/
│  │  │  └─ database.js
│  │  ├─ controllers/
│  │  │  ├─ auth.controller.js
│  │  │  └─ interview.controller.js
│  │  ├─ middlewares/
│  │  │  ├─ auth.middleware.js
│  │  │  ├─ file.middleware.js
│  │  │  └─ pdf.middleware.js
│  │  ├─ models/
│  │  │  ├─ blacklist.model.js
│  │  │  ├─ interviewReport.model.js
│  │  │  └─ user.model.js
│  │  ├─ routes/
│  │  │  ├─ auth.routes.js
│  │  │  └─ interview.routes.js
│  │  ├─ services/
│  │  │  └─ ai.service.js
│  │  ├─ utils/
│  │  │  ├─ aiExecutor.utils.js
│  │  │  └─ json.utils.js
│  │  └─ app.js
│  ├─ .env
│  ├─ .gitignore
│  ├─ package-lock.json
│  ├─ package.json
│  └─ server.js
├─ Frontend/
│  ├─ public/
│  │  ├─ favicon.svg
│  │  └─ icons.svg
│  ├─ src/
│  │  ├─ features/
│  │  │  ├─ auth/
│  │  │  │  ├─ components/
│  │  │  │  │  └─ Protected.jsx
│  │  │  │  ├─ hooks/
│  │  │  │  │  └─ useAuth.js
│  │  │  │  ├─ pages/
│  │  │  │  │  ├─ Login.jsx
│  │  │  │  │  └─ Register.jsx
│  │  │  │  ├─ services/
│  │  │  │  │  └─ auth.api.js
│  │  │  │  ├─ auth.context.jsx
│  │  │  │  └─ auth.form.scss
│  │  │  └─ interview/
│  │  │     ├─ hooks/
│  │  │     │  └─ useInterview.js
│  │  │     ├─ pages/
│  │  │     │  ├─ Home.jsx
│  │  │     │  └─ Interview.jsx
│  │  │     ├─ services/
│  │  │     │  └─ interview.api.js
│  │  │     ├─ style/
│  │  │     │  ├─ home.scss
│  │  │     │  └─ interview.scss
│  │  │     └─ interview.context.jsx
│  │  ├─ style/
│  │  │  └─ button.scss
│  │  ├─ App.jsx
│  │  ├─ app.routes.jsx
│  │  ├─ main.jsx
│  │  └─ style.scss
│  ├─ .gitignore
│  ├─ eslint.config.js
│  ├─ index.html
│  ├─ package-lock.json
│  ├─ package.json
│  ├─ README.md
│  └─ vite.config.js
└─ README.md
```
---

# 🔐 Environment Variables
Create a .env file inside `Backend/`
```
MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_GENAI_API_KEY=your_google_gemini_api_key

NODE_ENV = production / development
```

---

# 📦 Set-Up
## Installation
1. Clone Repository
```
git clone https://github.com/Prateek240898/CareerForge-AI.git
```

2. Install Backend Dependencies
```
cd Backend
npm install
```

3. Install Frontend Dependencies
```
cd ../Frontend
npm install
```

---

## Run Project
1. Start Backend
```
cd Backend
npm run dev
```

2. Start Frontend
```
cd Frontend
npm run dev
```

---

# 🧠 AI Workflow
```
Resume + Self Description + Job Description
                    ↓
          Google Gemini AI Analysis
                    ↓
     Skill Gap & Interview Report Generation
                    ↓
         ATS-Friendly Resume Generation
                    ↓
           HTML → PDF Conversion
```

---

# 🚀 Future Improvements
* Multiple Resume Templates
* AI Resume Scoring
* Mock Interview System
* AI Chat Assistant
* Cover Letter Generator
* Role-specific Learning Roadmaps
* Queue-based AI Processing
* Redis Caching

---

# 👨‍💻 Author
Prateek Agrawal ([LinkedIn](https://www.linkedin.com/in/prateekagrawal2498/), [GitHub](https://github.com/Prateek240898))

---

# 🌐 Live URL
```
https://careerforge-ai-client.onrender.com/login
```
