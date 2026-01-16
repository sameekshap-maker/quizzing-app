import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Homepage from './pages/Homepage';
import QuizMainPage from './components/QuizMainPage';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext';
import seedQuizzes from './utils/seedQuizzes';
import { Button } from 'react-bootstrap';

function App() {
  // Function to handle seeding (only run this ONCE to populate data)
  const handleSeedQuizzes = async () => {
    await seedQuizzes();
  };

  return (
    <AuthProvider>
      <BrowserRouter>
        {/* TEMPORARY: Button to seed quizzes - Remove after first use */}
        <div style={{ position: 'fixed', top: 10, right: 10, zIndex: 9999 }}>
          <Button 
            variant="warning" 
            size="sm" 
            onClick={handleSeedQuizzes}
          >
            Seed Quizzes (Click Once)
          </Button>
        </div>

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route path="/home" element={<Homepage />} />
          <Route path="/quiz/:quizId" element={<QuizMainPage />} />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/home" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;