// تلوين بسيط للكود في الشروح (مش محرر، مجرد عرض)
const TOKEN =
  /(<!--[\s\S]*?-->)|(<[!/]?[a-zA-Z][\w-]*)|("[^"]*"|'[^']*')|(\/?>)|([a-zA-Z-:@][\w:.-]*)(?==)|([^<"]+)/g

const CLASS = {
  comment: 'tk-c',
  tag: 'tk-tag',
  string: 'tk-str',
  attr: 'tk-attr',
  text: 'tk-txt',
}

export default function Snippet({ code }) {
  const parts = []
  let match
  let i = 0
  TOKEN.lastIndex = 0
  while ((match = TOKEN.exec(code)) !== null) {
    if (match[0] === '') {
      TOKEN.lastIndex += 1
      continue
    }
    let cls = CLASS.text
    if (match[1]) cls = CLASS.comment
    else if (match[2] || match[4]) cls = CLASS.tag
    else if (match[3]) cls = CLASS.string
    else if (match[5]) cls = CLASS.attr
    parts.push(
      <span key={i++} className={cls}>
        {match[0]}
      </span>
    )
  }
  return <code className="snippet-code">{parts}</code>
}
