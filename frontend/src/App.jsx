import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Homepage from './pages/Homepage';
import QuizTaking from './components/QuizTaking';
import Results from './components/Results';
import ProtectedRoute from './components/auth/ProtectedRoute';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { AuthProvider } from './context/AuthContext';
import seedQuizzes from './utils/seedQuizzes';
import { Button } from 'react-bootstrap';
import { useState } from 'react';

function App() {
  // const [seeded, setSeeded] = useState(false);

  // Function to handle seeding (only run this ONCE to populate data)
  const handleSeedQuizzes = async () => {
    const result = await seedQuizzes();
    if (result.success) {
      setSeeded(true);
      setTimeout(() => setSeeded(false), 3000); // Hide after 3 seconds
    }
  };

  return (
    <AuthProvider>
      <BrowserRouter>

        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Routes */}
          <Route 
            path="/home" 
            element={
              <ProtectedRoute>
                <Homepage />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/quiz/:quizId" 
            element={
              <ProtectedRoute>
                <QuizTaking />
              </ProtectedRoute>
            } 
          />
          
          <Route 
            path="/results/:resultId" 
            element={
              <ProtectedRoute>
                <Results />
              </ProtectedRoute>
            } 
          />
          
          {/* Default Route */}
          <Route path="/" element={<Navigate to="/home" />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;