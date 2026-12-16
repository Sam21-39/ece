'use client';
// Pages of a handwritten answer: take or choose photos, rotate, reorder, replace or remove them.
// Photos are made smaller on the phone (lib/photo.ts) and saved only when the answer is saved.
import { useState, type Dispatch, type SetStateAction } from 'react';
import Icon from './Icon';
import { rotate, savePhoto, shrink } from '@/lib/photo';

// A page with url null is still being prepared.
export type Page = { key: number; url: string | null; was?: string | null };
let nextKey = 1;

export const pagesBusy = (pages: Page[]) => pages.some((p) => !p.url);

// Save every page as its own photo document, in order. Returns their ids for the attempt.
export async function savePages(uid: string, pages: Page[], progress?: (m: string) => void): Promise<string[]> {
  const ids: string[] = [];
  for (let k = 0; k < pages.length; k++) {
    progress?.(`Saving page ${k + 1} of ${pages.length}…`);
    ids.push(await savePhoto(uid, pages[k].url!));
  }
  progress?.('');
  return ids;
}

export default function PhotoPicker({ pages, setPages, max, disabled = false, onError, note }: {
  pages: Page[]; setPages: Dispatch<SetStateAction<Page[]>>; max: number; disabled?: boolean; onError: (m: string) => void; note?: string;
}) {
  const [view, setView] = useState<number | null>(null);
  const lock = disabled || pagesBusy(pages);
  const patch = (key: number, url: string | null) => setPages((ps) => (url === null ? ps.filter((p) => p.key !== key) : ps.map((p) => (p.key === key ? { ...p, url } : p))));
  // Add new pages, or replace one page (replace = its key).
  const add = async (files: FileList | null, replace?: number) => {
    if (!files?.length) return;
    onError('');
    const room = replace === undefined ? max - pages.length : 1;
    const list = [...files].slice(0, room);
    if (files.length > room) onError(`Up to ${max} pages.`);
    const keys = list.map(() => nextKey++);
    if (replace === undefined) setPages((ps) => [...ps, ...keys.map((key) => ({ key, url: null }))]);
    else { keys[0] = replace; setPages((ps) => ps.map((p) => (p.key === replace ? { ...p, url: null, was: p.url ?? p.was } : p))); }
    for (let i = 0; i < list.length; i++) {
      try { patch(keys[i], await shrink(list[i])); } catch (e) {
        onError((e as Error).message);
        if (replace === undefined) patch(keys[i], null);
        else setPages((ps) => ps.flatMap((p) => (p.key !== replace ? [p] : p.was ? [{ ...p, url: p.was }] : [])));
      }
    }
  };
  const turn = async (key: number) => {
    const p = pages.find((x) => x.key === key);
    if (!p?.url) return;
    setPages((ps) => ps.map((x) => (x.key === key ? { ...x, url: null, was: p.url } : x)));
    try { patch(key, await rotate(p.url)); } catch (e) { patch(key, p.url); onError((e as Error).message); }
  };
  const move = (k: number, by: number) => setPages((ps) => { const a = [...ps]; [a[k], a[k + by]] = [a[k + by], a[k]]; return a; });
  return (
    <div className="photo-box">
      {pages.length > 0 && (
        <ol className="photo-list">{pages.map((p, k) => (
          <li key={p.key}>
            <span className="photo-page">Page {k + 1}</span>
            {p.url ? (
              <button className="photo-open" onClick={() => setView(k)} aria-label={`Show page ${k + 1} bigger`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.url} alt={`Page ${k + 1} of your answer`} />
              </button>
            ) : <div className="photo-wait" role="status">Preparing photo…</div>}
            <div className="photo-tools">
              <button className="small" disabled={!p.url || lock} onClick={() => void turn(p.key)} aria-label={`Rotate page ${k + 1}`}><Icon name="refresh" size={14} /> Rotate</button>
              <label className={'button small' + (!p.url || lock ? ' disabled' : '')}>
                <Icon name="camera" size={14} /> Replace
                <input type="file" accept="image/*" hidden disabled={!p.url || lock} onChange={(e) => { void add(e.target.files, p.key); e.target.value = ''; }} />
              </label>
              <button className="small" disabled={k === 0 || lock} onClick={() => move(k, -1)} aria-label={`Move page ${k + 1} up`}><Icon name="chevron-up" size={14} /></button>
              <button className="small" disabled={k === pages.length - 1 || lock} onClick={() => move(k, 1)} aria-label={`Move page ${k + 1} down`}><Icon name="chevron-down" size={14} /></button>
              <button className="small danger" disabled={!p.url || lock} onClick={() => setPages((ps) => ps.filter((x) => x.key !== p.key))} aria-label={`Remove page ${k + 1}`}><Icon name="x" size={14} /> Remove</button>
            </div>
          </li>
        ))}</ol>
      )}
      {pages.length < max && (
        <div className="photo-add">
          <label className={'button' + (lock ? ' disabled' : '')}>
            <Icon name="camera" size={17} /> {pages.length ? 'Take another page' : 'Take a photo'}
            <input type="file" accept="image/*" capture="environment" hidden disabled={lock} onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
          </label>
          <label className={'button' + (lock ? ' disabled' : '')}>
            <Icon name="file" size={17} /> Choose from gallery
            <input type="file" accept="image/*" multiple hidden disabled={lock} onChange={(e) => { void add(e.target.files); e.target.value = ''; }} />
          </label>
        </div>
      )}
      <p className="muted small">{note ?? `Up to ${max} pages.`} Photos are made smaller on your phone before they are saved.</p>
      {view !== null && pages[view]?.url && (
        <div className="photo-view" role="dialog" aria-modal="true" aria-label={`Page ${view + 1}`} onClick={() => setView(null)} onKeyDown={(e) => { if (e.key === 'Escape') setView(null); }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pages[view].url!} alt={`Page ${view + 1} of your answer`} />
          <button className="small" autoFocus onClick={() => setView(null)}><Icon name="x" size={14} /> Close</button>
        </div>
      )}
    </div>
  );
}
