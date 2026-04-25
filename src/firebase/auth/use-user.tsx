import { useAuthState } from "react-firebase-hooks/auth";

import { useAuth } from "../provider";

export const useUser = () => {
  const auth = useAuth();
  if (!auth) {
    throw new Error("Auth is not initialized");
  }
  const [user, loading, error] = useAuthState(auth);
  return { user, loading, error };
};
