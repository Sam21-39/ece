'use client';
// Firebase is loaded only when needed (sign-in, sync, papers, admin), so pages stay light.
// Config comes from NEXT_PUBLIC_FIREBASE_* environment variables set in Vercel (see .env.example).
import type { FirebaseApp } from 'firebase/app';
import type { Auth, User } from 'firebase/auth';
import type { Firestore } from 'firebase/firestore/lite';

const config = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};
export const firebaseReady = Boolean(config.apiKey && config.projectId && config.appId);

let app: Promise<{ app: FirebaseApp; auth: Auth; db: Firestore }> | null = null;
export function fb() {
  if (!firebaseReady) return Promise.reject(new Error('Sign-in is not set up on this copy of the site.'));
  app ??= (async () => {
    const [{ initializeApp }, { getAuth }, { getFirestore }] = await Promise.all([
      import('firebase/app'),
      import('firebase/auth'),
      import('firebase/firestore/lite'),
    ]);
    const a = initializeApp(config);
    return { app: a, auth: getAuth(a), db: getFirestore(a) };
  })();
  return app;
}
export const fs = () => import('firebase/firestore/lite');

export type Role = 'admin' | 'student' | null;
// Firestore doc ids can't hold '/', so 'sem-1/maths' is stored as 'sem-1__maths'.
export const docId = (subject: string) => subject.replace('/', '__');
export const subjectFromDoc = (id: string) => id.replace('__', '/');
export const paperDocId = (subject: string, paper: string) => `${docId(subject)}__${paper}`;
export type { User };
