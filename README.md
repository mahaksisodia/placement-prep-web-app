# Placement Platform

A comprehensive placement preparation platform for students to practice aptitude tests, solve coding problems, track their performance, and compete on leaderboards.

## Features

### 🎯 Core Features
- **User Authentication**: Secure registration and login system
- **Aptitude Tests**: Timed aptitude tests with multiple questions
- **Coding Practice**: Solve coding problems with a built-in code editor
- **Leaderboard**: See your rank among all students
- **Performance Analytics**: Visualize your progress with charts and graphs
- **Dashboard**: Track your overall performance and statistics

### 🎨 UI/UX Features
- Modern, responsive design with Tailwind CSS
- Beautiful gradient backgrounds and animations
- Intuitive navigation with sidebar layout
- Real-time progress tracking
- Interactive charts and visualizations

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Tailwind CSS
- Chart.js & React-Chartjs-2
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcryptjs for password hashing

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally on port 27017)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Make sure MongoDB is running:
```bash
# MongoDB should be running on mongodb://127.0.0.1:27017
```

4. Start the backend server:
```bash
node server.js
```

The backend will run on `http://127.0.0.1:8080`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Project Structure

```
Placement plat/
├── backend/
│   ├── models/
│   │   └── User.js          # User model with scores and progress
│   ├── server.js            # Express server with all API routes
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── layouts/         # Layout components
│   │   ├── pages/           # Page components
│   │   ├── App.js           # Main app with routing
│   │   └── index.js         # Entry point
│   └── package.json
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/register` - Register a new user
- `POST /api/login` - Login user

### User
- `GET /api/user` - Get current user profile (Protected)
- `POST /api/aptitude/score` - Save aptitude test score (Protected)
- `POST /api/coding/solve` - Mark coding problem as solved (Protected)

### Leaderboard
- `GET /api/leaderboard` - Get leaderboard data

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Dashboard**: View your overall statistics and quick actions
3. **Aptitude Test**: Take timed aptitude tests and see your scores
4. **Coding Practice**: Solve coding problems and track your progress
5. **Leaderboard**: See how you rank among all students
6. **Performance**: View detailed analytics and charts

## Features in Detail

### Aptitude Test
- 10-minute timer
- Multiple choice questions
- Automatic score calculation
- Results saved to database
- Retake option available

### Coding Practice
- Multiple difficulty levels (Easy, Medium, Hard)
- Problem descriptions with examples
- Code editor with syntax highlighting
- Mark problems as solved
- Track solved problems count

### Leaderboard
- Ranked by aptitude score and problems solved
- Highlights your position
- Shows total score calculation
- Top performers highlighted

### Performance Analytics
- Bar charts comparing top students
- Line charts showing trends
- Personal statistics cards
- Visual progress tracking

## Environment Variables

For production, create a `.env` file in the backend directory:

```
JWT_SECRET=your_secret_key_here
MONGODB_URI=mongodb://127.0.0.1:27017/placement_app
PORT=8080
```

## Security Notes

- Passwords are hashed using bcryptjs
- JWT tokens expire after 24 hours
- Protected routes require authentication
- CORS enabled for frontend-backend communication

## Future Enhancements

- [ ] Add more aptitude test categories
- [ ] Implement actual code execution for coding problems
- [ ] Add test history tracking
- [ ] Email notifications
- [ ] Admin dashboard
- [ ] Social features (comments, discussions)
- [ ] Mobile app version

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available for educational purposes.

