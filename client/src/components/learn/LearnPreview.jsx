export default function Preview({ srcDoc, runCount }) {
  return (
    <section className="panel preview-panel" aria-label="النتيجة">
      <div className="panel-bar">
        <span className="preview-title">النتيجة</span>
        <span className="preview-status">
          <span className={runCount > 0 ? 'status-dot live' : 'status-dot'} aria-hidden="true" />
          {runCount > 0 ? 'آخر تشغيل' : 'معاينة مبدئية'}
        </span>
      </div>
      <iframe
        key={runCount}
        className="preview-frame"
        title="معاينة نتيجة الكود"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        srcDoc={srcDoc}
      />
    </section>
  )
}
