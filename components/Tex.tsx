import katex from 'katex';
import 'katex/contrib/mhchem'; // \ce{H2O}, \pu{...}

// Renders text with $inline$ and $$display$$ maths. Newlines are kept (pre-line).
export default function Tex({ text, className }: { text: string; className?: string }) {
  const html = text
    // Inline maths keeps a full stop or comma right after it on the same line.
    .split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$[.,;:!?)]*)/g)
    .map((p) => {
      if (p.startsWith('$$')) return katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: false });
      const m = /^\$([^$]+?)\$([.,;:!?)]*)$/.exec(p);
      if (m) {
        const k = katex.renderToString(m[1], { throwOnError: false });
        return m[2] ? `<span class="nobr">${k}${m[2]}</span>` : k;
      }
      return p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    })
    .join('');
  return <div className={'tex ' + (className ?? '')} dangerouslySetInnerHTML={{ __html: html }} />;
}
