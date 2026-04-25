
'use client';

import {
  getAuth,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  updateProfile,
  sendPasswordResetEmail,
} from 'firebase/auth';
import { initializeFirebase } from '..';


// This function ensures Firebase is initialized and returns the auth instance.
function getAuthInstance() {
    const app = initializeFirebase();
    return getAuth(app);
}

export async function signUpWithEmail(email: string, password: string, displayName: string) {
  const auth = getAuthInstance();
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(userCredential.user, { displayName });
    return userCredential.user;
  } catch (error) {
    console.error('Error signing up:', error);
    throw error;
  }
}

export async function signInWithEmail(email: string, password: string) {
  const auth = getAuthInstance();
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    return userCredential.user;
  } catch (error) {
    console.error('Error signing in:', error);
    throw error;
  }
}

export async function signInWithGoogle() {
  const auth = getAuthInstance();
  const provider = new GoogleAuthProvider();
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error: any) {
    if (error.code === 'auth/unauthorized-domain') {
      const currentDomain = window.location.hostname;
      throw new Error(`Unauthorized Domain: Please add "${currentDomain}" to the "Authorized domains" list in your Firebase Console (Authentication > Settings > Authorized domains).`);
    }
    console.error('Error signing in with Google:', error);
    throw error;
  }
}

export function signOut() {
  const auth = getAuthInstance();
  return auth.signOut();
}

export async function sendPasswordReset(email: string) {
    const auth = getAuthInstance();
    try {
        await sendPasswordResetEmail(auth, email);
    } catch (error) {
        console.error('Error sending password reset email:', error);
        throw error;
    }
}
