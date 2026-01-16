import { db } from '../config/firebase';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  orderBy,
  serverTimestamp,
  doc,
  updateDoc,
  increment
} from 'firebase/firestore';

/**
 * Save quiz result to Firestore
 * Creates a new document in 'results' collection
 */
export const saveQuizResult = async (userId, quizId, resultData) => {
  try {
    console.log('💾 Saving quiz result...');
    
    // Add new document to 'results' collection
    const resultRef = await addDoc(collection(db, 'results'), {
      userId,              // Firebase UID of the user
      quizId,              // ID of the quiz taken
      score: resultData.score,
      totalQuestions: resultData.totalQuestions,
      percentage: resultData.percentage,
      timeSpent: resultData.timeSpent, // in seconds
      answers: resultData.answers,      // array of user's answers
      completedAt: serverTimestamp()
    });

    console.log('✅ Result saved with ID:', resultRef.id);

    // Update user's total quizzes taken count
    const userRef = doc(db, 'users', userId);
    await updateDoc(userRef, {
      totalQuizzesTaken: increment(1)
    });

    console.log('✅ User stats updated');

    return { success: true, resultId: resultRef.id };
  } catch (error) {
    console.error('❌ Error saving result:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get user's previous attempts for a specific quiz
 * Shows history of attempts with scores
 */
export const getUserQuizHistory = async (userId, quizId) => {
  try {
    console.log('📊 Fetching quiz history...');
    
    // Query results collection for this user and quiz
    const q = query(
      collection(db, 'results'),
      where('userId', '==', userId),
      where('quizId', '==', quizId),
      orderBy('completedAt', 'desc') // Most recent first
    );
    
    const querySnapshot = await getDocs(q);
    const results = [];
    
    querySnapshot.forEach((doc) => {
      results.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log(`✅ Found ${results.length} previous attempts`);
    return { success: true, results };
  } catch (error) {
    console.error('❌ Error fetching history:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Get all quiz results for a user
 * Used for user dashboard/profile
 */
export const getAllUserResults = async (userId) => {
  try {
    console.log('📈 Fetching all user results...');
    
    const q = query(
      collection(db, 'results'),
      where('userId', '==', userId),
      orderBy('completedAt', 'desc')
    );
    
    const querySnapshot = await getDocs(q);
    const results = [];
    
    querySnapshot.forEach((doc) => {
      results.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    console.log(`✅ Found ${results.length} total results`);
    return { success: true, results };
  } catch (error) {
    console.error('❌ Error fetching results:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Calculate score from user answers
 * Compares user answers with correct answers
 */
export const calculateScore = (userAnswers, questions) => {
  let correct = 0;
  const detailedAnswers = [];

  questions.forEach((question, index) => {
    const isCorrect = userAnswers[index] === question.correctAnswer;
    if (isCorrect) correct++;

    detailedAnswers.push({
      questionIndex: index,
      selectedAnswer: userAnswers[index],
      correctAnswer: question.correctAnswer,
      correct: isCorrect
    });
  });

  const totalQuestions = questions.length;
  const percentage = Math.round((correct / totalQuestions) * 100);

  return {
    score: correct,
    totalQuestions,
    percentage,
    answers: detailedAnswers
  };
};