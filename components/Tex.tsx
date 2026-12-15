import katex from 'katex';
import 'katex/contrib/mhchem'; // \ce{H2O}, \pu{...}

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// Text with $inline$ and $$display$$ maths as HTML. Newlines are kept (pre-line).
// A line that starts with "- " becomes a bullet point, its text indented after the dot.
export function texHtml(text: string) {
  const html = text
    // Inline maths keeps a full stop or comma right after it on the same line.
    .split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$[.,;:!?)]*)/g)
    .map((p) => {
      // A newline inside maths is only a space to TeX; dropping it keeps line breaks to the text.
      // Display maths is set as inline maths in display style, so a long formula can break after = or +
      // onto the next line on a phone instead of scrolling sideways.
      if (p.startsWith('$$')) return `<span class="katex-display wrap">${katex.renderToString('\\displaystyle ' + p.slice(2, -2).replace(/\n/g, ' '), { throwOnError: false })}</span>`;
      const m = /^\$([^$]+?)\$([.,;:!?)]*)$/.exec(p);
      if (m) {
        const k = katex.renderToString(m[1].replace(/\n/g, ' '), { throwOnError: false });
        return m[2] ? `<span class="nobr">${k}${m[2]}</span>` : k;
      }
      return esc(p);
    })
    .join('');
  return parts(bullets(html));
}

// Lines that start with an exam-style part label, "(a) " to "(h) ", sit on their own row with the
// label hanging to the left, so each part of a question stands apart.
function parts(html: string) {
  if ((html.match(/(^|\n)\([a-h]\) /g) ?? []).length < 2) return html; // needs at least (a) and (b)
  return html.split('\n').map((line, i, all) => {
    const m = /^\(([a-h])\) ([\s\S]*)$/.exec(line);
    if (!m) return line + (i < all.length - 1 && !/^\([a-h]\) /.test(all[i + 1]) ? '\n' : '');
    return `<span class="qpart"><span class="qpart-label">(${m[1]})</span><span class="qpart-text">${m[2]}</span></span>`;
  }).join('');
}

export default function Tex({ text, className }: { text: string; className?: string }) {
  return <div className={'tex ' + (className ?? '')} dangerouslySetInnerHTML={{ __html: texHtml(text) }} />;
}

// Lines that start with "- " become bullet rows. Other lines keep their newlines.
function bullets(html: string) {
  if (!/(^|\n)- /.test(html)) return html;
  let out = '';
  let afterBlock = true; // at the start, or after a bullet row, the next line needs no newline
  html.split('\n').forEach((line) => {
    if (line.startsWith('- ')) {
      out += `<span class="li"><span class="li-dot" aria-hidden="true">•</span><span class="li-text">${line.slice(2)}</span></span>`;
      afterBlock = true;
    } else {
      if (!afterBlock) out += '\n';
      out += line;
      afterBlock = false;
    }
  });
  return out;
}
