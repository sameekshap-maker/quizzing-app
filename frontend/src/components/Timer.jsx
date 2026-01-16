import { useState, useEffect } from 'react';
import { Badge } from 'react-bootstrap';

/**
 * Timer Component
 * Shows countdown timer and calls onTimeUp when time expires
 * @param {number} duration - Duration in seconds
 * @param {function} onTimeUp - Callback when timer reaches 0
 */
function Timer({ duration, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(duration);

  useEffect(() => {
    // Start countdown
    const timer = setInterval(() => {
      setTimeLeft((prevTime) => {
        if (prevTime <= 1) {
          clearInterval(timer);
          onTimeUp();
          return 0;
        }
        return prevTime - 1;
      });
    }, 1000);

    // Cleanup on unmount
    return () => clearInterval(timer);
  }, [onTimeUp]);

  // Format time as MM:SS
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Get badge color based on time remaining
  const getVariant = () => {
    if (timeLeft > duration * 0.5) return 'success';
    if (timeLeft > duration * 0.2) return 'warning';
    return 'danger';
  };

  return (
    <div>
      <Badge bg={getVariant()} className="fs-5 p-2">
        ⏱️ {formatTime(timeLeft)}
      </Badge>
      {timeLeft <= 60 && timeLeft > 0 && (
        <div>
          <small className="text-danger d-block mt-1">
            Hurry! Less than a minute left!
          </small>
        </div>
      )}
    </div>
  );
}

export default Timer;