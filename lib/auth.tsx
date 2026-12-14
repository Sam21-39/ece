'use client';
// Signed-in user, role and progress sync. Without sign-in the site still works; progress stays in this browser.
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { docId, fb, firebaseReady, fs, subjectFromDoc, type Role, type User } from './firebase';
import { loadAll, onSave, putSubject, type SubjectProgress } from './store';

type AuthState = {
  ready: boolean; // finished checking for an earlier sign-in
  user: User | null;
  role: Role;
  syncing: boolean;
  error: string;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};
const Ctx = createContext<AuthState>({ ready: false, user: null, role: null, syncing: false, error: '', signIn: async () => {}, signOut: async () => {} });
export const useAuth = () => useContext(Ctx);

const HINT = 'ece-signed-in';

// Plain-language messages for the sign-in errors people actually hit. Empty string = say nothing.
function friendly(e: unknown): string {
  const code = (e as { code?: string }).code ?? '';
  switch (code) {
    case 'auth/popup-closed-by-user':
    case 'auth/cancelled-popup-request':
    case 'auth/user-cancelled':
      return '';
    case 'auth/unauthorized-domain':
      return 'Sign-in is not allowed on this web address yet. Add it under Firebase > Authentication > Settings > Authorized domains.';
    case 'auth/operation-not-allowed':
      return 'Google sign-in is turned off in Firebase. Turn it on under Authentication > Sign-in method.';
    case 'auth/network-request-failed':
      return 'No internet connection. Check your connection and try again.';
    case 'auth/too-many-requests':
      return 'Too many tries. Wait a minute and try again.';
    case 'auth/web-storage-unsupported':
      return 'This browser is blocking storage that sign-in needs. Open the site in Chrome or Safari, not inside another app.';
    default:
      return (e as Error).message || 'Sign-in failed. Please try again.';
  }
} // set after a sign-in, so we only load Firebase on startup for people who use it

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<Role>(null);
  const [ready, setReady] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [error, setError] = useState('');
  const timers = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Pull the cloud copy and merge it with this browser, newest subject wins; push subjects that are newer here.
  const pull = useCallback(async (u: User) => {
    setSyncing(true);
    try {
      const { db } = await fb();
      const { collection, getDocs, doc, setDoc } = await fs();
      const snap = await getDocs(collection(db, 'users', u.uid, 'progress'));
      const cloud: Record<string, { data: string; updated: number }> = {};
      snap.forEach((d) => { cloud[subjectFromDoc(d.id)] = d.data() as { data: string; updated: number }; });
      const local = loadAll();
      for (const [s, c] of Object.entries(cloud)) {
        if (!local[s] || (local[s].updated ?? 0) < c.updated) putSubject(s, JSON.parse(c.data) as SubjectProgress, true);
      }
      for (const [s, p] of Object.entries(local)) {
        if (!cloud[s] || cloud[s].updated < (p.updated ?? 0)) await setDoc(doc(db, 'users', u.uid, 'progress', docId(s)), { data: JSON.stringify(p), updated: p.updated ?? 0 });
      }
    } catch (e) {
      setError('Could not sync progress: ' + (e as Error).message);
    } finally { setSyncing(false); }
  }, []);

  const afterSignIn = useCallback(async (u: User | null) => {
    setUser(u);
    if (!u) { setRole(null); setReady(true); return; }
    localStorage.setItem(HINT, '1');
    try {
      const { db } = await fb();
      const { doc, getDoc, setDoc } = await fs();
      // Profile so the admin page can list who has signed in.
      await setDoc(doc(db, 'users', u.uid), { name: u.displayName ?? '', email: u.email ?? '', photo: u.photoURL ?? '', seen: Date.now() });
      const r = await getDoc(doc(db, 'roles', u.uid));
      const rl = (r.exists() ? (r.data().role as Role) : null) ?? null;
      setRole(rl);
      if (rl) await pull(u);
    } catch (e) {
      setError((e as Error).message);
    }
    setReady(true);
  }, [pull]);

  // Restore an earlier sign-in, after the page has painted.
  useEffect(() => {
    if (!firebaseReady || !localStorage.getItem(HINT)) { setReady(true); return; }
    let unsub = () => {};
    const start = () => fb().then(async ({ auth }) => {
      const { onAuthStateChanged } = await import('firebase/auth');
      const { getRedirectResult } = await import('firebase/auth');
      getRedirectResult(auth).catch((e) => { const m = friendly(e); if (m) setError(m); });
      unsub = onAuthStateChanged(auth, (u) => { void afterSignIn(u); });
    }).catch(() => setReady(true));
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start); else setTimeout(start, 300);
    return () => unsub();
  }, [afterSignIn]);

  // Push local changes to the cloud a couple of seconds after they stop.
  useEffect(() => {
    if (!user || !role) return;
    return onSave((subject, p) => {
      clearTimeout(timers.current[subject]);
      timers.current[subject] = setTimeout(async () => {
        try {
          const { db } = await fb();
          const { doc, setDoc } = await fs();
          await setDoc(doc(db, 'users', user.uid, 'progress', docId(subject)), { data: JSON.stringify(p), updated: p.updated });
        } catch (e) { setError('Could not save progress online: ' + (e as Error).message); }
      }, 2500);
    });
  }, [user, role]);

  // Popup first; if the browser blocks popups (common on phones and in-app browsers), fall back to a full-page redirect.
  const signIn = useCallback(async () => {
    setError('');
    try {
      const { auth } = await fb();
      const { GoogleAuthProvider, signInWithPopup, signInWithRedirect } = await import('firebase/auth');
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: 'select_account' });
      try {
        const res = await signInWithPopup(auth, provider);
        await afterSignIn(res.user);
      } catch (e) {
        const code = (e as { code?: string }).code ?? '';
        if (code === 'auth/popup-blocked' || code === 'auth/operation-not-supported-in-this-environment') {
          localStorage.setItem(HINT, '1');
          await signInWithRedirect(auth, provider);
          return;
        }
        throw e;
      }
    } catch (e) {
      const msg = friendly(e);
      if (msg) setError(msg);
    }
  }, [afterSignIn]);

  const signOut = useCallback(async () => {
    const { auth } = await fb();
    const { signOut: so } = await import('firebase/auth');
    await so(auth);
    localStorage.removeItem(HINT);
    setUser(null); setRole(null);
  }, []);

  return <Ctx.Provider value={{ ready, user, role, syncing, error, signIn, signOut }}>{children}</Ctx.Provider>;
}
