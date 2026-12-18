import { useCallback, useEffect, useState } from 'react';

// ---------------------------------------------------------------------------
// DEMO admin authentication only. This is NOT secure and must be replaced
// with real authentication (Supabase Auth, Firebase Auth, etc.) before any
// production use. Credentials are intentionally simple placeholders.
// ---------------------------------------------------------------------------
const SESSION_KEY = 'rm_admin_session_v1';
const DEMO_USERNAME = 'admin';
const DEMO_PASSWORD = 'ritanshi2026';

export function useAdminAuth() {
  const [isAuthed, setIsAuthed] = useState<boolean>(() => sessionStorage.getItem(SESSION_KEY) === 'true');

  useEffect(() => {
    if (isAuthed) sessionStorage.setItem(SESSION_KEY, 'true');
  }, [isAuthed]);

  const login = useCallback((username: string, password: string): boolean => {
    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      sessionStorage.setItem(SESSION_KEY, 'true');
      setIsAuthed(true);
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    sessionStorage.removeItem(SESSION_KEY);
    setIsAuthed(false);
  }, []);

  return { isAuthed, login, logout };
}
