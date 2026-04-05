<h1 align="center">⏰ Smart Reminder System</h1>

<p align="center">
  <b>A premium, full-stack reminder and scheduling application designed to keep you on track.</b>
</p>

---

## 🚀 Overview

The **Smart Reminder System** is a beautifully designed, high-performance web application that allows users to create, manage, and receive real-time notifications for their scheduled tasks. Combining a sleek modern frontend with a robust realtime backend, this platform ensures you never miss an important event again.

## ✨ Features

- **User Authentication**: Secure JWT-based login and registration system.
- **Advanced Scheduling**: Set reminders with dates, times, and priority levels.
- **Drag & Drop Ordering**: Easily reorder and organize your reminders seamlessly.
- **Real-Time Notifications**: Instant WebSocket-based alerts when a reminder is triggered.
- **Premium UI/UX**: Built with a visually stunning, glassmorphism-inspired dark mode design.
- **Automated Background Jobs**: Highly reliable backend scheduler to process due tasks exactly on time.

## 🧠 Architecture

The system operates on a decoupled client-server architecture:
- **Frontend Layer**: React + Vite application handling state mapping, routing, and user interaction. WebSockets listen for server pushes.
- **Backend API Layer**: Flask REST API managing CRUD operations, authenticating users, and communicating with the database.
- **Database Layer**: MongoDB stores user profiles and reminder data in a document-based schema.
- **Scheduler Engine**: An APScheduler process constantly runs in the background, checking the database for reminders scheduled in the past or exactly now, and moving them to a 'triggered' state.
- **Real-Time Engine**: Flask-SocketIO pushes triggered reminder events instantly to connected frontend clients based on their unique User ID rooms.

## 🔄 Working Flow

1. **User Action**: The user logs into the React frontend and authors a new Reminder with a specific scheduled time.
2. **Data Storage**: The React frontend sends an HTTP POST request to the Flask server (`/api/reminders`). The server validates the request and writes the document to MongoDB.
3. **Background Scanning**: The Flask server runs an internal scheduler that checks MongoDB every 15 seconds. 
4. **Trigger Generation**: When the scheduler finds our reminder is past its `scheduled_for` date, it modifies the document's status to `triggered`.
5. **Real-time Push**: The backend emits a `reminders:triggered` Socket.io event specifically to the room belonging to that User ID.
6. **Delivery**: The React application catches the WebSocket event and immediately displays a beautiful Toast Notification to the user.

## 🛠 Tech Stack

### Frontend
- **React.js 18** & **Vite** (Rapid development and component management)
- **Tailwind CSS** (Utility-first styling with premium custom configurations)
- **Framer Motion** (Smooth layouts and micro-animations)
- **Socket.io-Client** (Real-time duplex communication)

### Backend
- **Python Flask** (Lightweight, robust API routing)
- **MongoDB + PyMongo** (Flexible NoSQL document database)
- **Flask-JWT-Extended** (Secure, token-based user sessions)
- **APScheduler** (Time-based background job execution)
- **Flask-SocketIO** (Real-time event broadcasting)

## 📂 Folder Structure

```
smart-reminder-app/
├── backend/                  # Flask Server Environment
│   ├── app.py                # Application Entry Point
│   ├── models/               # Data Structures & Validation
│   ├── routes/               # REST API Endpoints (Auth, Reminders)
│   ├── scheduler/            # APScheduler Background Tasks
│   ├── services/             # Core Business Logic & MongoDB Ops
│   └── utils/                # Database & HTTP Helpers
├── frontend/                 # React Application
│   ├── src/                  
│   │   ├── components/       # Reusable UI Elements
│   │   ├── pages/            # View Layouts
│   │   ├── context/          # React Context (Auth State)
│   │   ├── services/         # API Request Wrappers
│   │   └── App.jsx           # Main React Routes & WebSocket wrapper
├── README.md                 
└── .gitignore                
```

## ⚙️ Setup Instructions

### Backend Setup
1. Navigate to the `backend` directory.
2. Ensure you have Python installed. Create a virtual environment (`python -m venv venv`) and activate it.
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Create a `.env` file based on `.env.example` with your MongoDB URI:
   ```env
   MONGO_URI=mongodb+srv://<user>:<password>@cluster...
   JWT_SECRET_KEY=your_secret_key
   ```
5. Start the server (will run on port 5000):
   ```bash
   python app.py
   ```

### Frontend Setup
1. Navigate to the `frontend` directory.
2. Install node packages:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Visit `http://localhost:5173` in your browser.

## 📸 Screenshots

*(To be added)*
- `[Login Page Mockup]`
- `[Main Dashboard view with Reminders]`
- `[Toast Notification Fired]`

## 🔮 Future Improvements

- **Push Notifications**: Integrate native browser/mobile push notifications alongside WebSockets.
- **Email/SMS Alerts**: Utilize Twilio or SendGrid APIs to notify users when they are off-platform.
- **Repeating Reminders**: Advanced cron expressions to support weekly, monthly, and custom repeating intervals.
- **Calendar Integration**: Allow synchronization with Google Calendar and Outlook.

## 💡 Key Highlights

- **Rock-Solid Background Tasks**: The implementation of `APScheduler` ensures tasks are inherently detached from HTTP request cycles, guaranteeing scale and reliability.
- **Complete Decoupling**: Frontend and Backend operate with total independence via REST and Socket interfaces, simplifying potential mobile app integration.
- **State-of-the-art UI**: A distinct focus on aesthetics sets this application apart, leaning heavily on modern trends like dark glassmorphism.
