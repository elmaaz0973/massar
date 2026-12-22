const BASE_STYLE = `<style>
  html { -webkit-text-size-adjust: 100%; }
  body {
    margin: 0;
    padding: 18px 18px 26px;
    font-family: 'Cairo', system-ui, -apple-system, 'Segoe UI', Tahoma, sans-serif;
    color: #14204f;
    background: #ffffff;
    line-height: 1.95;
    font-size: 16px;
  }
  h1 { font-size: 26px; line-height: 1.5; margin: 0 0 12px; }
  h2 { font-size: 21px; line-height: 1.5; margin: 0 0 10px; }
  h3 { font-size: 18px; margin: 0 0 8px; }
  p { margin: 0 0 12px; }
  a { color: #2f6bf0; }
  img { max-width: 100%; height: auto; }
  ul, ol { padding-inline-start: 22px; margin: 0 0 12px; }
  button { font-family: inherit; }
</style>`

const FONT_LINK =
  '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />' +
  '<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&display=swap" rel="stylesheet" />'

/**
 * الكود اللي في المحرر بيتحوّل لصفحة كاملة تتفتح جوه iframe معزول.
 * لو الكود صفحة كاملة (<html>) بنستخدمه زي ما هو ونحقن الاستايل الأساسي في الهيد.
 */
export function buildPreviewDoc(code) {
  const source = String(code ?? '')
  if (/<html[\s>]/i.test(source)) {
    const injected = FONT_LINK + BASE_STYLE
    if (/<\/head>/i.test(source)) return source.replace(/<\/head>/i, `${injected}</head>`)
    return injected + source
  }
  return `<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
${FONT_LINK}
${BASE_STYLE}
</head>
<body>
${source}
</body>
</html>`
}
