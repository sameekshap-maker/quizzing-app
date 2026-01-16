import { auth, db } from '../config/firebase';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword,
  signOut 
} from 'firebase/auth';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

/**
 * Register a new user
 * Steps:
 * 1. Create account in Firebase Auth (Firebase auto-generates UID)
 * 2. Save user profile in Firestore using that UID
 */
export const registerUser = async (email, password, username) => {
  try {
    // Create authentication account - Firebase generates UID automatically
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    console.log('User registered with UID:', user.uid);

    // Create user profile document in Firestore
    // Document ID = user.uid (this is the Firebase UID!)
    await setDoc(doc(db, 'users', user.uid), {
      userId: user.uid,
      email: email,
      username: username,
      createdAt: serverTimestamp(),
      totalQuizzesTaken: 0
    });

    console.log('User profile created in Firestore');

    return { success: true, user };
  } catch (error) {
    console.error('Registration error:', error);
    return { success: false, error: error.message };
  }
};

/**
 * Login existing user
 * Firebase checks credentials and returns user with UID
 */
export const loginUser = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    console.log('User logged in:', userCredential.user.uid);
    return { success: true, user: userCredential.user };
  } catch (error) {
    console.error('Login error:', error);
    
    // User-friendly error messages
    let errorMessage = error.message;
    if (error.code === 'auth/user-not-found') {
      errorMessage = 'No account found with this email';
    } else if (error.code === 'auth/wrong-password') {
      errorMessage = 'Incorrect password';
    } else if (error.code === 'auth/invalid-email') {
      errorMessage = 'Invalid email format';
    }
    
    return { success: false, error: errorMessage };
  }
};

/**
 * Logout current user
 */
export const logoutUser = async () => {
  try {
    await signOut(auth);
    console.log('User logged out');
    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    return { success: false, error: error.message };
  }
};