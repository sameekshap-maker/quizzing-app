import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Badge, Alert, Table, Row, Col } from 'react-bootstrap';
import { db } from '../config/firebase';
import { doc, getDoc } from 'firebase/firestore';
import { getQuizById } from '../services/quizService';
import { getUserQuizHistory } from '../services/resultService';
import { useAuth } from '../context/AuthContext';

function Results() {
  const { resultId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [result, setResult] = useState(null);
  const [quiz, setQuiz] = useState(null);
  const [previousAttempts, setPreviousAttempts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadResults();
  }, [resultId]);

  const loadResults = async () => {
    try {
      // Fetch current result
      const resultDoc = await getDoc(doc(db, 'results', resultId));
      
      if (resultDoc.exists()) {
        const resultData = { id: resultDoc.id, ...resultDoc.data() };
        setResult(resultData);

        // Fetch quiz details
        const quizResult = await getQuizById(resultData.quizId);
        if (quizResult.success) {
          setQuiz(quizResult.quiz);
        }

        // Fetch previous attempts
        const historyResult = await getUserQuizHistory(currentUser.uid, resultData.quizId);
        if (historyResult.success) {
          // Filter out current attempt and limit to last 5
          const previous = historyResult.results
            .filter(r => r.id !== resultId)
            .slice(0, 5);
          setPreviousAttempts(previous);
        }
      } else {
        alert('Result not found!');
        navigate('/home');
      }
    } catch (error) {
      console.error('Error loading results:', error);
      alert('Error loading results');
    }

    setLoading(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'N/A';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleString();
  };

  const getGradeColor = (percentage) => {
    if (percentage >= 80) return 'success';
    if (percentage >= 60) return 'warning';
    return 'danger';
  };

  const getGrade = (percentage) => {
    if (percentage >= 90) return 'A+';
    if (percentage >= 80) return 'A';
    if (percentage >= 70) return 'B';
    if (percentage >= 60) return 'C';
    if (percentage >= 50) return 'D';
    return 'F';
  };

  if (loading) {
    return (
      <Container className="vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-primary" />
          <p className="mt-3">Loading results...</p>
        </div>
      </Container>
    );
  }

  if (!result || !quiz) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Results not found!</Alert>
      </Container>
    );
  }

  return (
    <Container className="py-5">
      {/* Header */}
      <Row className="mb-4">
        <Col>
          <h2>📊 Quiz Results</h2>
          <p className="text-muted">{quiz.title}</p>
        </Col>
      </Row>

      {/* Score Card */}
      <Card className="shadow-sm mb-4">
        <Card.Body className="text-center p-5">
          <h1 className="display-1 mb-3">
            <Badge bg={getGradeColor(result.percentage)}>
              {result.percentage}%
            </Badge>
          </h1>
          <h3 className="mb-4">
            Grade: <Badge bg={getGradeColor(result.percentage)}>{getGrade(result.percentage)}</Badge>
          </h3>
          
          <Row className="mt-4">
            <Col md={4}>
              <h5>Score</h5>
              <p className="fs-4">{result.score} / {result.totalQuestions}</p>
            </Col>
            <Col md={4}>
              <h5>Time Taken</h5>
              <p className="fs-4">{formatTime(result.timeSpent)}</p>
            </Col>
            <Col md={4}>
              <h5>Completed</h5>
              <p className="fs-4">{formatDate(result.completedAt)}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      {/* Detailed Answers */}
      <Card className="shadow-sm mb-4">
        <Card.Header>
          <h5 className="mb-0">📝 Answer Review</h5>
        </Card.Header>
        <Card.Body>
          {quiz.questions.map((question, index) => {
            const userAnswer = result.answers[index];
            const isCorrect = userAnswer?.correct;
            
            return (
              <Card key={index} className={`mb-3 ${isCorrect ? 'border-success' : 'border-danger'}`}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h6>
                      <Badge bg={isCorrect ? 'success' : 'danger'} className="me-2">
                        {isCorrect ? '✓' : '✗'}
                      </Badge>
                      Question {index + 1}
                    </h6>
                  </div>
                  
                  <p className="mb-3">{question.questionText}</p>
                  
                  <div>
                    <p className="mb-1">
                      <strong>Your answer:</strong>{' '}
                      <span className={isCorrect ? 'text-success' : 'text-danger'}>
                        {userAnswer?.selectedAnswer !== null && userAnswer?.selectedAnswer !== undefined
                          ? question.options[userAnswer.selectedAnswer]
                          : 'Not answered'}
                      </span>
                    </p>
                    {!isCorrect && (
                      <p className="mb-0">
                        <strong>Correct answer:</strong>{' '}
                        <span className="text-success">
                          {question.options[question.correctAnswer]}
                        </span>
                      </p>
                    )}
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </Card.Body>
      </Card>

      {/* Previous Attempts */}
      {previousAttempts.length > 0 && (
        <Card className="shadow-sm mb-4">
          <Card.Header>
            <h5 className="mb-0">📈 Previous Attempts</h5>
          </Card.Header>
          <Card.Body>
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Percentage</th>
                  <th>Time</th>
                </tr>
              </thead>
              <tbody>
                {previousAttempts.map((attempt, index) => (
                  <tr key={attempt.id}>
                    <td>{index + 1}</td>
                    <td>{formatDate(attempt.completedAt)}</td>
                    <td>{attempt.score} / {attempt.totalQuestions}</td>
                    <td>
                      <Badge bg={getGradeColor(attempt.percentage)}>
                        {attempt.percentage}%
                      </Badge>
                    </td>
                    <td>{formatTime(attempt.timeSpent)}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </Card.Body>
        </Card>
      )}

      {/* Action Buttons */}
      <div className="text-center">
        <Button 
          variant="primary" 
          size="lg" 
          onClick={() => navigate('/home')}
          className="me-3"
        >
          Back to Quizzes
        </Button>
        <Button 
          variant="outline-primary" 
          size="lg"
          onClick={() => navigate(`/quiz/${quiz.id}`)}
        >
          Retake Quiz
        </Button>
      </div>
    </Container>
  );
}

export default Results;