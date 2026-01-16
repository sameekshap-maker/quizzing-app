import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Container, Row, Col, Card, Button, Spinner, Alert, Badge } from 'react-bootstrap';
import { getAllQuizzes } from '../services/quizService';
import { logoutUser } from '../services/authService';
import { useAuth } from '../context/AuthContext';

function Homepage() {
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  // Fetch quizzes when component loads
  useEffect(() => {
    fetchQuizzes();
  }, []);

  const fetchQuizzes = async () => {
    setLoading(true);
    const result = await getAllQuizzes();

    if (result.success) {
      setQuizzes(result.quizzes);
      console.log('✅ Loaded quizzes:', result.quizzes.length);
    } else {
      setError(result.error);
      console.error('❌ Error loading quizzes:', result.error);
    }

    setLoading(false);
  };

  const handleStartQuiz = (quizId) => {
    navigate(`/quiz/${quizId}`);
  };

  const handleLogout = async () => {
    const result = await logoutUser();
    if (result.success) {
      navigate('/login');
    }
  };

  // Get difficulty badge color
  const getDifficultyVariant = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy': return 'success';
      case 'medium': return 'warning';
      case 'hard': return 'danger';
      default: return 'secondary';
    }
  };

  const handleMakeQuiz = () => {

  }

  if (loading) {
    return (
      <Container className="vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <Spinner animation="border" variant="primary" />
          <p className="mt-3">Loading quizzes...</p>
        </div>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h1>🎯 Quiz Portal</h1>
              <p className="text-muted">Welcome, {currentUser?.email}</p>
            </div>
            <div className="d-flex gap-2">
              <Button
                variant="danger"
                size="lg"
                onClick={handleMakeQuiz}
              >
                Add your own quiz!
              </Button>
              <Button variant="outline-danger" onClick={handleLogout}>
                Logout
              </Button>
            </div>
          </div>
        </Col>
      </Row>

      {/* Error Alert */}
      {error && (
        <Alert variant="danger" onClose={() => setError('')} dismissible>
          {error}
        </Alert>
      )}

      {/* No Quizzes Message */}
      {!loading && quizzes.length === 0 && (
        <Alert variant="info">
          <h5>No quizzes available</h5>
          <p>Click the "Seed Quizzes" button in the top-right corner to add sample quizzes.</p>
        </Alert>
      )}

      {/* Quiz List */}
      <Row>
        {quizzes.map((quiz) => (
          <Col key={quiz.id} xs={12} md={6} lg={4} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body className="d-flex flex-column">
                <div className="mb-2">
                  <Badge bg={getDifficultyVariant(quiz.difficulty)} className="me-2">
                    {quiz.difficulty || 'Medium'}
                  </Badge>
                  <Badge bg="info">{quiz.category || 'General'}</Badge>
                </div>

                <Card.Title>{quiz.title}</Card.Title>
                <Card.Text className="text-muted flex-grow-1">
                  {quiz.description}
                </Card.Text>

                <div className="mb-3">
                  <small className="text-muted">
                    📝 {quiz.totalQuestions || quiz.questions?.length} Questions
                  </small>
                  <br />
                  <small className="text-muted">
                    ⏱️ {quiz.timeLimit} minutes
                  </small>
                </div>

                <Button 
                  variant="primary" 
                  onClick={() => handleStartQuiz(quiz.id)}
                  className="mt-auto"
                >
                  Start Quiz
                </Button>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default Homepage;