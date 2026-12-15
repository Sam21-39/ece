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
      if (p.startsWith('$$')) return katex.renderToString(p.slice(2, -2).replace(/\n/g, ' '), { displayMode: true, throwOnError: false });
      const m = /^\$([^$]+?)\$([.,;:!?)]*)$/.exec(p);
      if (m) {
        const k = katex.renderToString(m[1].replace(/\n/g, ' '), { throwOnError: false });
        return m[2] ? `<span class="nobr">${k}${m[2]}</span>` : k;
      }
      return esc(p);
    })
    .join('');
  return bullets(html);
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
