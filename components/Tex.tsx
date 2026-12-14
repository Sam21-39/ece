import katex from 'katex';
import 'katex/contrib/mhchem'; // \ce{H2O}, \pu{...}

// Renders text with $inline$ and $$display$$ maths. Newlines are kept (pre-line).
export default function Tex({ text, className }: { text: string; className?: string }) {
  const html = text
    .split(/(\$\$[\s\S]+?\$\$|\$[^$]+?\$)/g)
    .map((p) => {
      if (p.startsWith('$$')) return katex.renderToString(p.slice(2, -2), { displayMode: true, throwOnError: false });
      if (p.startsWith('$') && p.length > 1) return katex.renderToString(p.slice(1, -1), { throwOnError: false });
      return p.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    })
    .join('');
  return <div className={'tex ' + (className ?? '')} dangerouslySetInnerHTML={{ __html: html }} />;
}
