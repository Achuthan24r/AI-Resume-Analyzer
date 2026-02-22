# 🚀 AI Resume Analyzer

An AI-powered Resume Analyzer web application that evaluates resumes, calculates ATS score, detects skills, and provides improvement suggestions using OpenAI.

Built with Next.js, MongoDB, and OpenAI API.

---

## 🌟 Features

- 📄 Upload Resume (PDF)
- 🔍 Extract Resume Text
- 🤖 AI-Based Resume Analysis
- 📊 ATS Score Calculation (0–100)
- 🛠 Skill Detection
- ❌ Missing Skill Suggestions
- 💡 Resume Improvement Tips
- 🗂 Resume History Dashboard
- 🌐 Fully Responsive UI

---

## 🛠 Tech Stack

### Frontend
- Next.js (App Router)
- Tailwind CSS
- React Hooks

### Backend
- Next.js API Routes
- MongoDB
- Mongoose

### AI Integration
- OpenAI API

### File Handling
- PDF Parsing (`pdf-parse`)
- FormData Upload

---

## 📂 Project Structure


resume-analyzer/
│
├── app/
│ ├── page.jsx
│ ├── dashboard/
│ └── api/
│ ├── analyze/
│ └── upload/
│
├── lib/
│ ├── mongodb.js
│ └── openai.js
│
├── models/
│ └── Resume.js
│
├── public/
└── .env


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository


git clone https://github.com/your-username/ai-resume-analyzer.git

cd ai-resume-analyzer


---

### 2️⃣ Install Dependencies


npm install


---

### 3️⃣ Setup Environment Variables

Create a `.env.local` file:


MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key


---

### 4️⃣ Run Development Server


npm run dev


Open in browser:

http://localhost:3000


---

## 📬 API Endpoints

### POST `/api/analyze`

Accepts resume text and returns:


{
"skills": [],
"missingSkills": [],
"atsScore": 85,
"suggestions": []
}


---

## 🚀 Deployment

Frontend & Backend:
- Vercel

Database:
- MongoDB Atlas

---

## 📈 Future Enhancements

- 🔐 User Authentication
- 📊 Job Description Matching
- 🧠 AI Resume Rewriting
- 📄 Download Improved Resume
- 🌍 Multi-language Support
- 💰 SaaS Subscription Model

---

## 🎯 Why This Project?

This project demonstrates:

- Fullstack development skills
- AI API integration
- File handling & parsing
- Database design
- Clean UI/UX design
- Real-world problem solving

It is designed to be a recruiter-level portfolio project.

---

## 👨‍💻 Author

Achuthan Rameshkumar  
Full Stack Developer  
React | Next.js | MongoDB | Node.js  

---

## 📜 License

This project is open-source and free to use.
