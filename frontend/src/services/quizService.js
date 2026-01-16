import { db } from '../config/firebase';
import { collection, getDocs, doc, getDoc } from 'firebase/firestore';

// Get all available quizzes
export const getAllQuizzes = async () => {
  try {
    const querySnapshot = await getDocs(collection(db, 'quizzes'));
    const quizzes = [];
    
    querySnapshot.forEach((doc) => {
      quizzes.push({
        id: doc.id,
        ...doc.data()
      });
    });
    
    return { success: true, quizzes };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get specific quiz by ID
export const getQuizById = async (quizId) => {
  try {
    const docRef = doc(db, 'quizzes', quizId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { 
        success: true, 
        quiz: { id: docSnap.id, ...docSnap.data() } 
      };
    } else {
      return { success: false, error: 'Quiz not found' };
    }
  } catch (error) {
    return { success: false, error: error.message };
  }
};