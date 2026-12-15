'use client';
// Signed-in user and what they may see. Signed out, the site shows semester, subject and chapter names only.
// Access comes from Firestore (rules enforce it; this only decides what to show):
//   admin   = a read of adminProbe/check succeeds (the rules allow it to admins only)
//   student = roles/{uid} exists; its answers / feedback / progress switches are set by the admin
//   feedback = "Right or wrong": practice says whether her answer is right, with no answers or solutions
import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { fb, firebaseReady, fs, type User } from './firebase';
import { applyReset } from './store';

export type Access = 'none' | 'student' | 'admin';
type AuthState = {
  ready: boolean; // finished checking for an earlier sign-in and reading access
  user: User | null;
  access: Access;
  canSeeAnswers: boolean;
  canSeeFeedback: boolean; // right or wrong in practice only (true whenever canSeeAnswers is)
  canSeeProgress: boolean;
  error: string;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
};
const Ctx = createContext<AuthState>({ ready: false, user: null, access: 'none', canSeeAnswers: false, canSeeFeedback: false, canSeeProgress: false, error: '', signIn: async () => {}, signOut: async () => {} });
export const useAuth = () => useContext(Ctx);

const HINT = 'ece-signed-in'; // set after a sign-in, so we only load Firebase on startup for people who use it
export const CONTENT_CACHE = 'ece-c:'; // localStorage prefix for lesson content (lib/data.ts)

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
}

type Roles = { access: Access; answers: boolean; feedback: boolean; progress: boolean; reset?: number };
const NONE: Roles = { access: 'none', answers: false, feedback: false, progress: false };
const ADMIN: Roles = { access: 'admin', answers: true, feedback: true, progress: true };

async function readRoles(uid: string, admin: boolean): Promise<Roles> {
  if (admin) return ADMIN;
  const { db } = await fb();
  const { doc, getDoc } = await fs();
  const r = await getDoc(doc(db, 'roles', uid));
  if (!r.exists()) return NONE;
  const x = r.data();
  if (x.role === 'admin') return ADMIN;
  const reset = typeof x.reset === 'number' ? x.reset : undefined;
  return { access: x.role === 'student' ? 'student' : 'none', answers: x.answers === true, feedback: x.feedback === true, progress: x.progress === true, reset };
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<Roles>(NONE);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState('');
  const admin = useRef<{ uid: string; yes: boolean } | null>(null);

  const afterSignIn = useCallback(async (u: User | null) => {
    setUser(u);
    if (!u) { setRoles(NONE); setReady(true); return; }
    localStorage.setItem(HINT, '1');
    try {
      const { db } = await fb();
      const { doc, getDoc, setDoc } = await fs();
      // Profile so the admin page can list who has signed in.
      await setDoc(doc(db, 'users', u.uid), { name: u.displayName ?? '', email: u.email ?? '', photo: u.photoURL ?? '', seen: Date.now() });
      if (admin.current?.uid !== u.uid) {
        let yes = false;
        try { await getDoc(doc(db, 'adminProbe', 'check')); yes = true; } catch { /* permission denied: not an admin */ }
        admin.current = { uid: u.uid, yes };
      }
      const r = await readRoles(u.uid, admin.current.yes);
      applyReset(u.uid, r.reset); // the admin reset her progress: clear what this browser keeps too
      setRoles(r);
    } catch (e) {
      setError((e as Error).message);
    }
    setReady(true);
  }, []);

  // Restore an earlier sign-in, after the page has painted.
  useEffect(() => {
    if (!firebaseReady || !localStorage.getItem(HINT)) { setReady(true); return; }
    let unsub = () => {};
    const start = () => fb().then(async ({ auth }) => {
      const { onAuthStateChanged, getRedirectResult } = await import('firebase/auth');
      getRedirectResult(auth).catch((e) => { const m = friendly(e); if (m) setError(m); });
      unsub = onAuthStateChanged(auth, (u) => { void afterSignIn(u); });
    }).catch(() => setReady(true));
    const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
    if (w.requestIdleCallback) w.requestIdleCallback(start); else setTimeout(start, 300);
    return () => unsub();
  }, [afterSignIn]);

  // The admin may flip a switch while the site is open: read it again when the tab comes back.
  useEffect(() => {
    if (!user) return;
    const again = () => {
      readRoles(user.uid, admin.current?.yes ?? false).then((r) => {
        // Reset while the site was open: start the page again so nothing old stays in memory.
        if (applyReset(user.uid, r.reset)) location.reload(); else setRoles(r);
      }).catch(() => {});
    };
    window.addEventListener('focus', again);
    return () => window.removeEventListener('focus', again);
  }, [user]);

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

  // Sign out, drop cached lessons from this device and reload, so nothing of the account stays in memory.
  const signOut = useCallback(async () => {
    const { auth } = await fb();
    const { signOut: so } = await import('firebase/auth');
    await so(auth);
    localStorage.removeItem(HINT);
    Object.keys(localStorage).filter((k) => k.startsWith(CONTENT_CACHE)).forEach((k) => localStorage.removeItem(k));
    location.reload();
  }, []);

  const value: AuthState = {
    ready, user, error, signIn, signOut,
    access: user ? roles.access : 'none',
    canSeeAnswers: !!user && (roles.access === 'admin' || (roles.access === 'student' && roles.answers)),
    canSeeFeedback: !!user && (roles.access === 'admin' || (roles.access === 'student' && (roles.answers || roles.feedback))),
    canSeeProgress: !!user && (roles.access === 'admin' || (roles.access === 'student' && roles.progress)),
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
