import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import { useFetch } from '../useFetch.js';

function EssayPractice({ essays }) {
  const [answers, setAnswers] = useState({});
  const [revealed, setRevealed] = useState({});
  const [marks, setMarks] = useState({});

  return (
    <section className="essays">
      <h3>أسئلة مقالية</h3>
      <p className="muted">
        زي ورقة الوزارة: اكتب إجابتك الأول، وبعدها اعرض الإجابة النموذجية وقيّم نفسك. الأسئلة دي للتدريب ومش داخلة في درجة الكويز.
      </p>

      {essays.map((q, i) => (
        <div className="essay-q" key={i}>
          <p className="essay-prompt">
            <span className="lnum">{i + 1}</span> {q.prompt}
          </p>
          <textarea
            rows={5}
            value={answers[i] ?? ''}
            onChange={(e) => setAnswers({ ...answers, [i]: e.target.value })}
            placeholder="اكتب إجابتك هنا…"
            aria-label={`إجابة السؤال المقالي ${i + 1}`}
          />

          {!revealed[i] ? (
            <button type="button" className="btn ghost small" onClick={() => setRevealed({ ...revealed, [i]: true })}>
              اعرض الإجابة النموذجية
            </button>
          ) : (
            <div className="essay-model">
              <p className="essay-model-label">الإجابة النموذجية</p>
              <p>{q.modelAnswer}</p>
              {q.keyPoints?.length > 0 && (
                <ul>
                  {q.keyPoints.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {q.source && <p className="muted">راجع {q.source} من الكتاب.</p>}
              <div className="essay-marks">
                <span className="muted">قيّم نفسك:</span>
                {[
                  [1, 'صح'],
                  [0.5, 'نص'],
                  [0, 'غلط'],
                ].map(([value, label]) => (
                  <button
                    key={label}
                    type="button"
                    className={`essay-mark ${marks[i] === value ? 'active' : ''}`}
                    onClick={() => setMarks({ ...marks, [i]: value })}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </section>
  );
}

export default function Quiz({ lessonId, onPassed }) {
  const { user } = useAuth();
  const { data, loading, error } = useFetch(() => api.quiz(lessonId), [lessonId]);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  if (loading || error || !data) return null; // لا يظهر شيء إن لم يوجد كويز

  const { questions, essays = [] } = data;
  const allAnswered = questions.every((_, i) => answers[i] !== undefined);

  async function submit() {
    setSubmitting(true); setSubmitError('');
    try {
      const res = await api.submitQuiz(lessonId, questions.map((_, i) => answers[i]));
      setResult(res);
      if (res.passed && res.saved) onPassed?.();
    } catch (e) {
      setSubmitError(e.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="quiz">
      <h2>تحقق من فهمك</h2>

      {questions.map((q, i) => {
        const r = result?.results[i];
        return (
          <div key={i} className={`q${result ? ' is-locked' : ''}`}>
            <div className="q-head"><span className="lnum q-num">{i + 1}</span><span className="q-text">{q.prompt}</span></div>
            <div className="q-opts">
            {q.options.map((opt, j) => {
              const cls = r ? (j === r.correctIndex ? 'right' : j === r.chosen ? 'wrong' : '') : '';
              return (
                <label key={j} className={`opt ${cls}`}>
                  <input type="radio" name={`q${i}`} checked={answers[i] === j} onChange={() => setAnswers({ ...answers, [i]: j })} />
                  <span>{opt}</span>
                </label>
              );
            })}
            </div>
            {r && (
              <p className={`feedback ${r.correct ? 'ok' : 'bad'}`}>
                {r.correct ? 'إجابة صحيحة. ' : 'إجابة غير صحيحة. '}{r.explanation}{r.source && <span className="source-note"> (راجع {r.source} من الكتاب)</span>}
              </p>
            )}
          </div>
        );
      })}

      {submitError && <p className="state error">{submitError}</p>}

      {!result ? (
        <>
          <button className="btn" disabled={submitting} onClick={submit}>
            {submitting ? 'جارٍ التصحيح…' : 'تصحيح الإجابات'}
          </button>
          {!allAnswered && (
            <p className="state" style={{ marginTop: 8 }}>
              فاضل {questions.length - Object.keys(answers).length} سؤال من غير إجابة — جاوب عليهم كلهم وبعدين اضغط تصحيح الإجابات.
            </p>
          )}
        </>
      ) : (
        <div className={`box result ${result.passed ? 'pass' : ''}`}>
          <h3>نتيجتك: {result.score} من {result.total} ({result.percent}%)</h3>
          <p>
            {result.passed ? 'أحسنت! اجتزت الكويز.' : `تحتاج ${Math.round(result.passRatio * 100)}% على الأقل للنجاح. راجع الدرس وحاول مرة أخرى.`}
          </p>
          {result.saved
            ? <p className="muted">تم حفظ نتيجتك في سجل تقدّمك.</p>
            : <p className="muted"><Link to="/login">سجّل دخولك</Link> لحفظ نتيجتك وتتبع تقدّمك.</p>}
          <button className="btn ghost" onClick={() => { setResult(null); setAnswers({}); }}>إعادة المحاولة</button>
        </div>
      )}

      {essays.length > 0 && <EssayPractice essays={essays} />}
    </section>
  );
}
