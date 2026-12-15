'use client';
// Photos of handwritten exam-set answers. Made smaller here (long side 1600 px, JPEG) so each fits in one
// Firestore document (photos/{uid}/log/{id}, under 900 kB). No Cloud Storage, so it stays on the free plan.
import { fb, fs } from './firebase';

const MAX_SIDE = 1600;
const LIMIT = 880_000; // characters of the data URL

export const UNREADABLE = 'This photo type can\u2019t be read here. Try Choose from gallery, or take the photo again.';

async function decode(src: Blob): Promise<ImageBitmap | HTMLImageElement> {
  if ('createImageBitmap' in window) {
    // from-image turns sideways phone photos upright (EXIF orientation).
    try { return await createImageBitmap(src, { imageOrientation: 'from-image' } as ImageBitmapOptions); } catch { /* fall back */ }
  }
  const url = URL.createObjectURL(src);
  try {
    const img = new Image();
    img.src = url;
    await img.decode();
    return img;
  } finally { URL.revokeObjectURL(url); }
}

// Draw (optionally turned 90 degrees clockwise) on a white canvas and re-encode as JPEG, shrinking until it fits.
function encode(img: ImageBitmap | HTMLImageElement, turn: boolean): string {
  const w = img.width, h = img.height;
  for (const side of [MAX_SIDE, 1280, 1024]) {
    const k = Math.min(1, side / Math.max(w, h));
    const dw = Math.round(w * k), dh = Math.round(h * k);
    const c = document.createElement('canvas');
    c.width = turn ? dh : dw; c.height = turn ? dw : dh;
    const g = c.getContext('2d');
    if (!g) break;
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    if (turn) { g.translate(c.width, 0); g.rotate(Math.PI / 2); }
    g.drawImage(img, 0, 0, dw, dh);
    for (const q of [0.72, 0.6, 0.5]) {
      const url = c.toDataURL('image/jpeg', q);
      if (url.startsWith('data:image/jpeg;base64,') && url.length < LIMIT) return url;
    }
  }
  throw new Error('This photo is too large to save. Take it a little further away and try again.');
}

// A phone photo as a JPEG data URL small enough to save. Throws with a plain message if it can't.
export async function shrink(file: File): Promise<string> {
  if (file.type && !file.type.startsWith('image/')) throw new Error('That file is not a photo.');
  const img = await decode(file).catch(() => { throw new Error(UNREADABLE); });
  return encode(img, false);
}

// The same page turned a quarter turn clockwise.
export async function rotate(dataUrl: string): Promise<string> {
  const blob = await (await fetch(dataUrl)).blob();
  return encode(await decode(blob), true);
}

export async function savePhoto(uid: string, data: string): Promise<string> {
  const { db } = await fb();
  const { addDoc, collection } = await fs();
  const d = await addDoc(collection(db, 'photos', uid, 'log'), { at: Date.now(), data });
  return d.id;
}

export async function loadPhoto(uid: string, id: string): Promise<string | null> {
  const { db } = await fb();
  const { doc, getDoc } = await fs();
  const d = await getDoc(doc(db, 'photos', uid, 'log', id));
  return d.exists() ? (d.data().data as string) : null;
}
