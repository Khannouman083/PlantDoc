"use client";

import { Auth, getAuth } from "firebase/auth";
import { FirebaseApp } from "firebase/app";
import { initializeFirebase } from ".";
import { FirebaseProvider } from "./provider";
import { Firestore, getFirestore } from "firebase/firestore";

let firebaseApp: FirebaseApp | null = null;
let auth: Auth | null = null;
let firestore: Firestore | null = null;

// This function ensures Firebase is initialized only once on the client
function getFirebase() {
  if (!firebaseApp) {
    const app = initializeFirebase();
    firebaseApp = app;
    auth = getAuth(app);
    firestore = getFirestore(app);
  }
  return { firebaseApp, auth, firestore };
}

export function FirebaseClientProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { firebaseApp, auth, firestore } = getFirebase();
  return (
    <FirebaseProvider
      firebaseApp={firebaseApp}
      auth={auth}
      firestore={firestore}
    >
      {children}
    </FirebaseProvider>
  );
}
