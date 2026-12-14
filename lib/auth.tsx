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

const HINT = 'ece-signed-in'; // set after a sign-in, so we only load Firebase on startup for people who use it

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

  const signIn = useCallback(async () => {
    setError('');
    try {
      const { auth } = await fb();
      const { GoogleAuthProvider, signInWithPopup } = await import('firebase/auth');
      const res = await signInWithPopup(auth, new GoogleAuthProvider());
      await afterSignIn(res.user);
    } catch (e) {
      const msg = (e as Error).message;
      if (!/popup-closed|cancelled-popup/.test(msg)) setError(msg);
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
