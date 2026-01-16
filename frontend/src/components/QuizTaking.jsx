import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Container, Card, Button, Form, Alert, ProgressBar, Badge, Modal } from 'react-bootstrap';
import { getQuizById } from '../services/quizService';
import { saveQuizResult, calculateScore } from '../services/resultService';
import { useAuth } from '../context/AuthContext';
import Timer from '../components/Timer';

function QuizTaking() {
  const { quizId } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState([]);
  const [timeUp, setTimeUp] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    loadQuiz();
  }, [quizId]);

  const loadQuiz = async () => {
    setLoading(true);
    const result = await getQuizById(quizId);

    if (result.success) {
      setQuiz(result.quiz);
      // Initialize answers array with null values
      setSelectedAnswers(new Array(result.quiz.questions.length).fill(null));
      console.log('✅ Quiz loaded:', result.quiz.title);
    } else {
      alert('Error loading quiz: ' + result.error);
      navigate('/home');
    }

    setLoading(false);
  };

  const handleAnswerSelect = (answerIndex) => {
    const newAnswers = [...selectedAnswers];
    newAnswers[currentQuestion] = answerIndex;
    setSelectedAnswers(newAnswers);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleTimeUp = () => {
    setTimeUp(true);
    alert('⏰ Time is up! Submitting your quiz...');
    handleSubmitQuiz();
  };

  const handleSubmitClick = () => {
    // Check if all questions are answered
    const unanswered = selectedAnswers.filter(ans => ans === null).length;
    if (unanswered > 0) {
      if (!window.confirm(`You have ${unanswered} unanswered question(s). Submit anyway?`)) {
        return;
      }
    }
    setShowSubmitModal(true);
  };

  const handleSubmitQuiz = async () => {
    setShowSubmitModal(false);
    setSubmitting(true);

    // Calculate time spent in seconds
    const timeSpent = Math.floor((Date.now() - startTime) / 1000);

    // Calculate score
    const scoreData = calculateScore(selectedAnswers, quiz.questions);

    // Save result to Firestore
    const result = await saveQuizResult(currentUser.uid, quizId, {
      ...scoreData,
      timeSpent
    });

    if (result.success) {
      console.log('✅ Quiz result saved!');
      // Navigate to results page
      navigate(`/results/${result.resultId}`);
    } else {
      alert('Error saving result: ' + result.error);
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <Container className="vh-100 d-flex justify-content-center align-items-center">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3">Loading quiz...</p>
        </div>
      </Container>
    );
  }

  if (!quiz) {
    return (
      <Container className="py-5">
        <Alert variant="danger">Quiz not found!</Alert>
      </Container>
    );
  }

  const question = quiz.questions[currentQuestion];
  const progress = ((currentQuestion + 1) / quiz.questions.length) * 100;

  return (
    <Container className="py-4">
      {/* Header */}
      <Card className="mb-3">
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <h4 className="mb-1">{quiz.title}</h4>
              <small className="text-muted">
                Question {currentQuestion + 1} of {quiz.questions.length}
              </small>
            </div>
            <Timer 
              duration={quiz.timeLimit * 60} 
              onTimeUp={handleTimeUp}
            />
          </div>
          <ProgressBar now={progress} className="mt-3" style={{height: '8px'}} />
        </Card.Body>
      </Card>

      {/* Question Card */}
      <Card className="shadow-sm">
        <Card.Body className="p-4">
          <h5 className="mb-4">
            <Badge bg="primary" className="me-2">Q{currentQuestion + 1}</Badge>
            {question.questionText}
          </h5>

          <Form>
            {question.options.map((option, index) => (
              <Card 
                key={index}
                className={`mb-3 cursor-pointer ${
                  selectedAnswers[currentQuestion] === index 
                    ? 'border-primary bg-light' 
                    : ''
                }`}
                onClick={() => handleAnswerSelect(index)}
                style={{ cursor: 'pointer' }}
              >
                <Card.Body className="d-flex align-items-center">
                  <Form.Check
                    type="radio"
                    name={`question-${currentQuestion}`}
                    checked={selectedAnswers[currentQuestion] === index}
                    onChange={() => handleAnswerSelect(index)}
                    className="me-3"
                  />
                  <span>{option}</span>
                </Card.Body>
              </Card>
            ))}
          </Form>
        </Card.Body>
      </Card>

      {/* Navigation Buttons */}
      <div className="d-flex justify-content-between mt-4">
        <Button 
          variant="outline-secondary" 
          onClick={handlePrevious}
          disabled={currentQuestion === 0}
        >
          ← Previous
        </Button>

        <div>
          {currentQuestion === quiz.questions.length - 1 ? (
            <Button 
              variant="success" 
              onClick={handleSubmitClick}
              disabled={submitting}
            >
              {submitting ? 'Submitting...' : 'Submit Quiz'}
            </Button>
          ) : (
            <Button 
              variant="primary" 
              onClick={handleNext}
            >
              Next →
            </Button>
          )}
        </div>
      </div>

      {/* Submit Confirmation Modal */}
      <Modal show={showSubmitModal} onHide={() => setShowSubmitModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Submit Quiz?</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <p>Are you sure you want to submit your quiz?</p>
          <p className="text-muted">
            Answered: {selectedAnswers.filter(a => a !== null).length} / {quiz.questions.length}
          </p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSubmitModal(false)}>
            Cancel
          </Button>
          <Button variant="success" onClick={handleSubmitQuiz}>
            Submit
          </Button>
        </Modal.Footer>
      </Modal>
    </Container>
  );
}

export default QuizTaking;