import { forwardRef, memo } from 'react';
import { Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';

// نسمح بـ <details>/<summary> فقط (للإجابات القابلة للطي) وكل شيء آخر يُنظَّف.
const schema = {
  ...defaultSchema,
  tagNames: [...(defaultSchema.tagNames || []), 'details', 'summary'],
};


// خيارات الاختيار من متعدد بتتكتب في ملفات الدروس على سطر واحد (أ. ... ب. ... ج. ... د. ...)
// فبتطلع كنص متصل. هنا بنفصلها لسطر لكل خيار قبل الرندر، مع الحفاظ على المسافة البادئة
// عشان تفضل جوه عنصر القائمة. السؤال بيفضل في فقرته لوحده.
const OPT_RUN = /^(.*?)(أ\.\s.+?)\s+(ب\.\s.+?)\s+(ج\.\s.+?)\s+(د\.\s.+?)\s*$/;

function splitOptionRuns(md) {
  if (!md || md.indexOf('د.') === -1) return md;
  const out = [];
  for (const line of md.split('\n')) {
    const m = line.match(OPT_RUN);
    if (!m) { out.push(line); continue; }
    const indent = (line.match(/^\s*/) || [''])[0];
    const stem = m[1].replace(/\s+$/, '');
    const opts = [m[2], m[3], m[4], m[5]].map((x) => x.trim());
    if (stem.trim()) {
      out.push(stem + '  ');           // السؤال في سطره، وبعده كسر صريح
    } else if (out.length && !/\s\s$/.test(out[out.length - 1])) {
      out[out.length - 1] += '  ';     // الخيارات في سطر لوحدها: نكسر السطر اللي قبلها
    }
    out.push(opts.join('  \n' + indent) + '');
    out[out.length - 1] = indent + out[out.length - 1].replace(/^\s+/, '');
  }
  return out.join('\n');
}

const components = {
  a: ({ href = '', children }) =>
    href.startsWith('/') && !href.startsWith('//')
      ? <Link to={href}>{children}</Link>
      : <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>,
  table: (props) => <div className="table-wrap"><table {...props} /></div>,
};

const Markdown = forwardRef(function Markdown({ children }, ref) {
  return (
    <div className="prose" ref={ref}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw, [rehypeSanitize, schema]]} components={components}>
        {splitOptionRuns(children || '')}
      </ReactMarkdown>
    </div>
  );
});

export default memo(Markdown);
