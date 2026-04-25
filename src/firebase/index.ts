import { initializeApp } from "firebase/app";
import { firebaseConfig } from "./config";
import {
  FirebaseProvider,
  FirebaseClientProvider,
  useFirebase,
  useFirebaseApp,
  useAuth,
  useFirestore,
} from "./provider";

import { useUser } from "./auth/use-user";

function initializeFirebase() {
  return initializeApp(firebaseConfig);
}

export {
  initializeFirebase,
  FirebaseProvider,
  FirebaseClientProvider,
  useUser,
  useFirebase,
  useFirebaseApp,
  useAuth,
  useFirestore,
};
