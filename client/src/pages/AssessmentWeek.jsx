import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useFetch } from '../useFetch.js';
import { Loading } from '../components/State.jsx';
import Bi from '../components/Bidi.jsx';
import '../bank.css';

const LETTERS = ['أ', 'ب', 'ج', 'د'];

// أسبوع واحد: كل الأسئلة في صفحة واحدة، تصحيح فوري للموضوعي وإجابة نموذجية للمقالي
export default function AssessmentWeek() {
  const { grade = 'grade-1', term = 'term-1', n } = useParams();
  const t = Number(String(term).replace(/\D/g, '')) || 1;
  const week = Number(n);
  const { data, loading, error } = useFetch(() => api.assessmentWeek(grade, t, week), [grade, t, week]);
  const [answers, setAnswers] = useState({});   // id -> { choice, res }
  const [essays, setEssays] = useState({});     // id -> { model, marks }
  const [result, setResult] = useState(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState('');

  useEffect(() => { setAnswers({}); setEssays({}); setResult(null); }, [grade, t, week]);

  const objective = useMemo(() => (data ? data.questions.filter((q) => q.type !== 'essay') : []), [data]);
  const essaysList = useMemo(() => (data ? data.questions.filter((q) => q.type === 'essay') : []), [data]);
  const answered = Object.keys(answers).length;

  async function choose(q, choice) {
    if (answers[q.id] || busy) return;
    setBusy(true); setErr('');
    try {
      const res = await api.assessmentCheck(grade, t, week, q.id, choice);
      setAnswers((a) => ({ ...a, [q.id]: { choice, res } }));
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  }

  async function reveal(q) {
    if (busy) return;
    setBusy(true); setErr('');
    try {
      const r = await api.assessmentReveal(grade, t, week, q.id);
      setEssays((s) => ({ ...s, [q.id]: { model: r.modelAnswer, marks: r.marks } }));
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  }

  async function finish() {
    setBusy(true); setErr('');
    try {
      const list = Object.entries(answers).map(([id, a]) => ({ id, choice: a.choice }));
      setResult(await api.assessmentFinish(grade, t, week, list));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (e) { setErr(e.message); } finally { setBusy(false); }
  }

  if (loading) return <div className="bk-page"><Loading /></div>;
  if (error) return (
    <div className="bk-page">
      <p className="crumbs"><Link to={`/assessments/${grade}/${term}`}>التقييمات</Link></p>
      <div className="quiet-state"><p>التقييم مش متاح دلوقتي.</p>
        <button type="button" className="btn ghost" onClick={() => window.location.reload()}>تحديث الصفحة</button></div>
    </div>
  );

  if (result) {
    const essayCount = result.essayCount || 0;
    return (
      <div className="bk-page">
        <p className="crumbs"><Link to={`/assessments/${grade}/${term}`}>التقييمات</Link> / {data.title}</p>
        <div className="bk-result">
          <div className="bk-score" style={{ '--p': result.percent }}><div><b>{result.percent}%</b><small>الموضوعي: {result.correct} من {result.total}</small></div></div>
          <h2>خلصت {data.title}</h2>
          {essayCount > 0 && (
            <p className="muted">
              النسبة فوق للأسئلة الموضوعية بس ({result.total} سؤال). وفي {essayCount} أسئلة مقالية بتقييمك لنفسك،
              ومش داخلة في النسبة.
            </p>
          )}
          <p className="muted"><Link className="btn" to={`/assessments/${grade}/${term}`}>رجوع للتقييمات</Link></p>
        </div>
      </div>
    );
  }

  return (
    <div className="bk-page">
      <p className="crumbs"><Link to={`/assessments/${grade}/${term}`}>التقييمات</Link> / {data.title}</p>
      <h1>{data.title}</h1>
      <p className="bk-sub">
        {data.questions.length} سؤال - {objective.length} موضوعي، {essaysList.length} مقالي.
        اتجاوب على الموضوعي وهتتصحح فورًا، والمقالي شوف إجابته النموذجية بعد ما تحاول.
      </p>
      {err && <p className="state error">{err}</p>}

      {(data.sections || []).map((sec) => {
        const qs = data.questions.filter((q) => q.section === sec.id);
        if (!qs.length) return null;
        return (
          <section key={sec.id} className="bk-sec">
            <h2 className="bk-sec-title">{sec.title}</h2>
            {qs.map((q) => {
              const a = q.type !== 'essay' ? answers[q.id] : null;
              const e = q.type === 'essay' ? essays[q.id] : null;
              return (
                <div key={q.id} className="bk-q">
                  <div className="q-head">
                    <span className="bk-num bk-num-s">{q.number}</span>
                    <span className="badge">{q.type === 'essay' ? 'مقالي' : q.type === 'tf' ? 'صح / خطأ' : 'اختيار من متعدد'}</span>
                    {q.type === 'essay' && q.marks ? <span className="badge">{q.marks} درجات</span> : null}
                  </div>
                  <p className="bk-prompt"><Bi text={q.prompt} /></p>
                  {q.type !== 'essay' ? (
                    <div className="bk-opts" role="group">
                      {q.options.map((opt, i) => {
                        let cls = '';
                        if (a) cls = i === a.res.correctIndex ? 'right' : i === a.choice ? 'wrong' : 'dim';
                        return (
                          <button key={i} type="button" className={`bk-opt ${cls}`} disabled={Boolean(a) || busy} onClick={() => choose(q, i)}>
                            <span className="bk-k">{LETTERS[i]}</span>
                            {a && i === a.res.correctIndex ? <span className="bk-mark">✓</span> : a && i === a.choice ? <span className="bk-mark">✕</span> : null}
                            <span><Bi text={opt} /></span>
                          </button>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="bk-essay">
                      {!e && (
                        <button type="button" className="btn ghost" disabled={busy} onClick={() => reveal(q)}>شوف الإجابة النموذجية</button>
                      )}
                      {e && (
                        <div className="bk-model">
                          <p className="muted">الإجابة النموذجية:</p>
                          <p><Bi text={e.model} /></p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </section>
        );
      })}

      <div className="bk-next">
        <button type="button" className="btn" disabled={busy} onClick={finish}>
          {busy ? 'جارٍ حساب نتيجتك…' : `شوف نتيجتك (${answered} من ${objective.length} موضوعي)`}
        </button>
      </div>
    </div>
  );
}
