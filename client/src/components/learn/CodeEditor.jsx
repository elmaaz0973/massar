import CodeMirror from '@uiw/react-codemirror'
import { html } from '@codemirror/lang-html'
import { EditorView } from '@codemirror/view'
import { keymap } from '@codemirror/view'
import { HighlightStyle, syntaxHighlighting } from '@codemirror/language'
import { tags as t } from '@lezer/highlight'

// نفس شكل محرر VS Code: خلفية غامقة، ألوان للكود، أرقام سطور، وإغلاق تلقائي للتاجات
const massarTheme = EditorView.theme(
  {
    '&': {
      backgroundColor: '#0d1226',
      color: '#e4e9ff',
      fontSize: '13px',
      height: '100%',
    },
    '&.cm-focused': { outline: 'none' },
    '.cm-scroller': {
      fontFamily: "'JetBrains Mono', 'Cairo', ui-monospace, SFMono-Regular, Menlo, monospace",
      lineHeight: '1.9',
      paddingBlock: '12px',
    },
    '.cm-content': { caretColor: '#7fb3ff', paddingBlock: '2px' },
    '.cm-gutters': {
      backgroundColor: '#0d1226',
      color: '#3c476f',
      border: 'none',
      paddingInlineEnd: '6px',
    },
    '.cm-activeLine': { backgroundColor: '#141c38' },
    '.cm-activeLineGutter': { backgroundColor: '#141c38', color: '#a3b4ec' },
    '.cm-cursor, .cm-dropCursor': { borderLeftColor: '#7fb3ff', borderLeftWidth: '2px' },
    '&.cm-focused .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': {
      backgroundColor: '#2b3d80',
    },
    '.cm-selectionMatch': { backgroundColor: '#1f2b5c' },
    '.cm-matchingBracket, &.cm-focused .cm-matchingBracket': {
      backgroundColor: '#1e2a55',
      outline: '1px solid #3c4b88',
    },
    '.cm-tooltip': {
      backgroundColor: '#121935',
      border: '1px solid #1f2a4f',
      borderRadius: '8px',
      color: '#e4e9ff',
    },
    '.cm-tooltip-autocomplete > ul > li[aria-selected]': {
      backgroundColor: '#1e2a55',
      color: '#ffffff',
    },
    '.cm-lineNumbers .cm-gutterElement': { paddingInlineStart: '8px' },
  },
  { dark: true }
)

const massarHighlight = HighlightStyle.define([
  { tag: t.tagName, color: '#7fb3ff' },
  { tag: t.angleBracket, color: '#9aa7d6' },
  { tag: t.attributeName, color: '#c9a2ff' },
  { tag: t.attributeValue, color: '#8fe0b6' },
  { tag: t.string, color: '#8fe0b6' },
  { tag: t.comment, color: '#5b6893', fontStyle: 'italic' },
  { tag: t.number, color: '#f2b880' },
  { tag: t.keyword, color: '#ff9fb4' },
  { tag: t.propertyName, color: '#c9a2ff' },
  { tag: t.punctuation, color: '#9aa7d6' },
  { tag: t.invalid, color: '#ff9fb4' },
])

const runKeymap = (onRun) =>
  keymap.of([
    {
      key: 'Mod-Enter',
      run: () => {
        onRun()
        return true
      },
    },
  ])

export default function CodeEditor({ value, onChange, onRun }) {
  return (
    <CodeMirror
      value={value}
      height="auto"
      theme={massarTheme}
      extensions={[html({ autoCloseTags: true }), syntaxHighlighting(massarHighlight), runKeymap(onRun)]}
      onChange={(next) => onChange(next)}
      basicSetup={{
        lineNumbers: true,
        foldGutter: false,
        highlightActiveLine: true,
        highlightActiveLineGutter: true,
        bracketMatching: true,
        closeBrackets: true,
        autocompletion: true,
        highlightSelectionMatches: false,
        searchKeymap: false,
      }}
      aria-label="محرر الكود"
    />
  )
}
