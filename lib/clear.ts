'use client';
// Keeps an element clear of the bars that stay on screen while the page scrolls: the top bar, the
// chapter tabs and a test's clock bar at the top; the Back/Next bar and the phone's bottom menu at the bottom.
const TOP = '.topbar, .tabs, .run-bar';
const BOTTOM = '.bottom-nav, .quiz .nav';
const GAP = 12;

// The part of the window that no bar covers, in viewport pixels.
export function clearArea() {
  const vh = window.innerHeight;
  let top = 0, bottom = vh;
  document.querySelectorAll<HTMLElement>(TOP).forEach((e) => {
    const r = e.getBoundingClientRect();
    if (r.height && r.top >= -1 && r.top < vh / 3 && getComputedStyle(e).position === 'sticky') top = Math.max(top, r.bottom);
  });
  document.querySelectorAll<HTMLElement>(BOTTOM).forEach((e) => {
    const r = e.getBoundingClientRect();
    if (r.height && r.top < vh && r.bottom > (vh * 2) / 3) bottom = Math.min(bottom, r.top);
  });
  return { top, bottom };
}

// Scrolls only as far as needed. 'start' puts the element's top just under the top bars.
export function keepClear(el: Element | null | undefined, where: 'start' | 'nearest' = 'nearest') {
  if (!el || typeof window === 'undefined') return;
  const { top, bottom } = clearArea();
  const r = el.getBoundingClientRect();
  if (where === 'start' || r.top < top + GAP || r.height > bottom - top - 2 * GAP) window.scrollBy({ top: r.top - top - GAP });
  else if (r.bottom > bottom - GAP) window.scrollBy({ top: r.bottom - bottom + GAP });
}

// True when the element's top is hidden under a top bar.
export function underTopBars(el: Element | null | undefined) {
  return !!el && el.getBoundingClientRect().top < clearArea().top + 4;
}
