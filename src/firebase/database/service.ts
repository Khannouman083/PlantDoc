'use client';

import { getDatabase, ref, push, serverTimestamp, set, get, query, orderByChild, limitToLast } from 'firebase/database';
import { initializeFirebase } from '..';

// This function ensures Firebase is initialized only once.
function getDb() {
  const app = initializeFirebase();
  // IMPORTANT: Make sure your databaseURL is correctly set in your firebaseConfig
  return getDatabase(app);
}

const db = getDb();
const CONTACTS_PATH = 'contacts';

type ContactMessage = {
  name: string;
  email: string;
  message: string;
};

export async function saveContactMessage(data: ContactMessage) {
  try {
    const contactsRef = ref(db, CONTACTS_PATH);
    const newContactRef = push(contactsRef);
    await set(newContactRef, {
      ...data,
      createdAt: serverTimestamp(),
    });
    return newContactRef.key;
  } catch (error) {
    console.error('Error adding document to Realtime Database: ', error);
    throw new Error('Could not save contact message.');
  }
}
