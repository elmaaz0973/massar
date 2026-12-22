import { Link, useParams } from 'react-router-dom';
import { api } from '../api.js';
import { useFetch } from '../useFetch.js';
import { Loading } from '../components/State.jsx';
import '../bank.css';

// فهرس التقييمات الأسبوعية لصف وترم
export default function Assessments() {
  const { grade = 'grade-1', term = 'term-1' } = useParams();
  const t = Number(String(term).replace(/\D/g, '')) || 1;
  const { data, loading, error } = useFetch(() => api.assessmentWeeks(grade, t), [grade, t]);

  return (
    <div className="bk-page">
      <p className="crumbs"><Link to="/">الرئيسية</Link> / التقييمات الأسبوعية</p>
      <h1>التقييمات الأسبوعية</h1>
      <p className="bk-sub">
        تقييم لكل أسبوع زي ملف الوزارة: أسئلة صح/خطأ واختيار من متعدد ومقالي.
        الأسئلة الموضوعية بتتصحح فورًا، والمقالي بيتقارن بالإجابة النموذجية وتقيّمه لنفسك.
      </p>
      {loading && <Loading />}
      {error && (
        <div className="quiet-state">
          <p>التقييمات مش متاحة دلوقتي. جرّب تحدّث الصفحة بعد شوية.</p>
          <button type="button" className="btn ghost" onClick={() => window.location.reload()}>تحديث الصفحة</button>
        </div>
      )}
      {data && (
        <div className="bk-units">
          {data.weeks.map((w) => (
            <Link key={w.week} className="bk-unit open" to={`/assessments/${grade}/${term}/week/${w.week}`}>
              <span className="bk-num">{String(w.week).padStart(2, '0')}</span>
              <h3>{w.title}</h3>
              <span className="bk-meta">
                {w.total} سؤال - {w.objective} موضوعي، {w.essay} مقالي
                {w.marks ? ` - ${w.marks} درجة` : ''}
              </span>
              <span className="bk-side"><span className="bk-tag">ابدأ ←</span></span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
