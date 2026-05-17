# Online Live Polling System — Research Grid Assessment

A full-stack real-time polling system built for the Research Grid technical assessment.

---

## Live Demo

Frontend: <your vercel url>  
Backend: <your render url>

## GitHub Repository

[View Repository](https://github.com/tusharrajput51220/rgrid_assessment)

---

## Tech Stack

### Frontend

- Next.js (App Router)
- Tailwind CSS
- Axios
- Recharts
- Socket.IO Client

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.IO
- Express Session

### DevOps

- Docker
- Docker Compose
- Vercel
- Render

---

## Features

### Audience

- View nominees
- Vote once per session
- Prevent duplicate voting

### Admin

- Secure admin login
- Session persistence after refresh
- Real-time live vote updates
- Total vote counter
- Individual nominee counts
- Live bar chart

### Bonus

- Fully dockerized application
- One-command startup using docker-compose

---

## Default Admin Credentials

Username: admin  
Password: admin123

---

## Project Structure

```text
rgrid_assessment/
│── backend/
│── frontend/
│── docker-compose.yml
│── README.md
```

---

## Local Setup

### 1. Clone repository

```bash
git clone https://github.com/tusharrajput51220/rgrid_assessment.git
cd rgrid_assessment
```

---

### 2. Backend setup

```bash
cd backend
npm install
npm run dev
```

Runs on:
`http://localhost:5000`

---

### 3. Frontend setup

```bash
cd frontend
npm install
npm run dev
```

Runs on:
`http://localhost:3000`

---

## Docker Setup

Make sure Docker Desktop is installed.

Run:

```bash
docker compose up --build
```

App URLs:

Frontend:
`http://localhost:3000`

Backend:
`http://localhost:5000`

MongoDB:
`mongodb://localhost:27017`

Stop:

```bash
docker compose down
```

---

## Environment Variables

### backend/.env

```env
PORT=5000
MONGO_URI=mongodb+srv://tusharrajput51220:Esxp2UcwuoGC5fFD@cluster0.cjyuatb.mongodb.net/rgrid?retryWrites=true&w=majority
CLIENT_URL=http://localhost:3000
SESSION_SECRET=mysecret123
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
```

---

### frontend/.env.local

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

---

## Notes

- Real-time communication handled using Socket.IO
- Votes update instantly on admin dashboard
- MongoDB seeder auto-loads default nominees
- Responsive UI for desktop/tablet/mobile

---

## Author

Tushar Rajput
