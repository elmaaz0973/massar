import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useFetch } from '../useFetch.js';
import { useAuth } from '../AuthContext.jsx';
import { useProgress } from '../ProgressContext.jsx';
import { Loading, ErrorBox } from '../components/State.jsx';
import { termOfUnit } from '../data/curriculum.js';
import { TERM1_PATH, EXTRA_TERM1_UNITS } from '../data/school-path.js';
import '../school.css';

const VISITED_KEY = 'massar-learn-visited';

function readVisited() {
  try {
    return new Set(JSON.parse(localStorage.getItem(VISITED_KEY) || '[]'));
  } catch {
    return new Set();
  }
}

function writeVisited(set) {
  try {
    localStorage.setItem(VISITED_KEY, JSON.stringify([...set]));
  } catch {
    /* التخزين مش متاح */
  }
}

export default function SchoolPath() {
  const { user } = useAuth();
  const { ids: doneIds } = useProgress();
  const { data, loading, error } = useFetch(() => api.stage('grade-1'), []);
  const [visited, setVisited] = useState(readVisited);
  const [openUnits, setOpenUnits] = useState(() => new Set());

  useEffect(() => {
    writeVisited(visited);
  }, [visited]);

  const units = data?.units ?? [];
  const stage = data?.stage;

  const term1Units = useMemo(
    () => units.filter((u) => termOfUnit('grade-1', u) === 1).sort((a, b) => a.number - b.number),
    [units]
  );

  // الفصول الخمسة بترتيب الوزارة، وكل واحد مربوط بوحدته الحقيقية
  const chapters = useMemo(
    () =>
      TERM1_PATH.map((chapter) => {
        const unit = term1Units.find((u) => u.number === chapter.unit) || null;
        const lessons = (unit?.lessons ?? [])
          .filter((l) => l.status === 'published')
          .sort((a, b) => a.order - b.order);
        return { ...chapter, unit, lessons };
      }),
    [term1Units]
  );

  const extras = useMemo(
    () =>
      EXTRA_TERM1_UNITS.map((n) => term1Units.find((u) => u.number === n)).filter(Boolean),
    [term1Units]
  );

  const pathLessons = chapters.flatMap((c) => c.lessons);
  const doneCount = pathLessons.filter((l) => doneIds.has(String(l._id))).length;
  const pct = pathLessons.length ? Math.round((doneCount / pathLessons.length) * 100) : 0;
  const nextLesson = pathLessons.find((l) => !doneIds.has(String(l._id))) || null;
  const nextChapter = nextLesson
    ? chapters.find((c) => c.lessons.some((l) => l._id === nextLesson._id))
    : null;

  const openUnit = (id) =>
    setOpenUnits((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const markVisited = (id) => setVisited((prev) => new Set(prev).add(String(id)));

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} />;

  return (
    <div className="school">
      <header className="school-head">
        <p className="school-kicker">{stage?.title || 'الصف الأول الثانوي'} - الترم الأول</p>
        <h1 className="school-title">امشي من أول درس لآخر درس.</h1>
        <p className="school-lead">
          المسار مرتّب زي الكتاب: خمسة فصول، وتحتها دروسها بالترتيب. افتح الدرس، ذاكر، اختبر نفسك في بنك
          الأسئلة، وبعدين ارجع كمّل اللي بعده.
        </p>
      </header>

      <section className="school-progress" aria-label="تقدمك">
        <div className="progress-top">
          <span className="progress-count">
            <strong>{doneCount}</strong> من {pathLessons.length} درس
          </span>
          <span className="progress-pct">{pct}%</span>
        </div>
        <div className="progress-bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="progress-note">
          {user
            ? 'التقدم ده جاي من حسابك: الدرس بيتحسب خلص لما تحله من صفحته.'
            : 'انت مش مسجل دخول، فبنحفظ الدروس اللي فتحتها على الجهاز ده بس. سجّل دخول عشان تقدمك يتحفظ في حسابك.'}
        </p>
        {nextLesson ? (
          <Link
            className="btn next-btn"
            to={`/stages/grade-1/lessons/${nextLesson.slug}`}
            onClick={() => markVisited(nextLesson._id)}
          >
            كمّل من هنا: {nextLesson.title}
          </Link>
        ) : (
          <p className="progress-done">خلّصت كل دروس المسار. راجع اللي واقف فيه من بنك الأسئلة.</p>
        )}
        {nextChapter && nextLesson && (
          <p className="progress-next">التالي في خطة {nextChapter.title}</p>
        )}
      </section>

      <ol className="chapter-list">
        {chapters.map((chapter, index) => {
          const unit = chapter.unit;
          const isOpen = openUnits.has(unit?._id) || false;
          const chapterDone = chapter.lessons.filter((l) => doneIds.has(String(l._id))).length;

          return (
            <li key={chapter.key} className={`chapter ${isOpen ? 'is-open' : ''}`}>
              <button
                type="button"
                className="chapter-head"
                onClick={() => unit && openUnit(unit._id)}
                aria-expanded={isOpen}
                disabled={!unit}
              >
                <span className="chapter-num">{String(index + 1).padStart(2, '0')}</span>
                <span className="chapter-titles">
                  <span className="chapter-title">{chapter.title}</span>
                  <span className="chapter-meta">
                    {unit ? `الوحدة ${unit.number}: ${unit.title}` : 'الوحدة مش موجودة في المنصة'}
                    {chapter.lessons.length ? ` - ${chapter.lessons.length} دروس` : ''}
                    {chapterDone ? ` - خلصت ${chapterDone}` : ''}
                  </span>
                </span>
                <svg className="chapter-chevron" viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M4 6.5 8 10.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>

              {isOpen && unit && (
                <div className="chapter-body">
                  <p className="chapter-hint">{chapter.hint}</p>

                  <ol className="step-list">
                    {chapter.lessons.map((lesson) => {
                      const done = doneIds.has(String(lesson._id));
                      const seen = visited.has(String(lesson._id));
                      const isNext = nextLesson && lesson._id === nextLesson._id;
                      return (
                        <li key={lesson._id}>
                          <Link
                            className={`step ${done ? 'is-done' : ''} ${isNext ? 'is-next' : ''}`}
                            to={`/stages/grade-1/lessons/${lesson.slug}`}
                            onClick={() => markVisited(lesson._id)}
                          >
                            <span className="step-num">{lesson.number}</span>
                            <span className="step-title">{lesson.title}</span>
                            <span className={`step-state ${done ? 'done' : isNext ? 'next' : seen ? 'seen' : ''}`}>
                              {done ? 'خلصت' : isNext ? 'التالي' : seen ? 'فتحته' : 'متاح'}
                            </span>
                          </Link>
                        </li>
                      );
                    })}
                  </ol>

                  {chapter.bank && (
                    <Link className="bank-link" to={`/bank/unit/${chapter.bank}`}>
                      بنك أسئلة الوحدة {chapter.bank}
                      <span aria-hidden="true">←</span>
                    </Link>
                  )}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {extras.length > 0 && (
        <section className="school-extra">
          <h2 className="school-h2">كمان في الترم الأول</h2>
          <p className="school-hint">وحدتين في نفس الترم ومش من فصول ورقة الامتحان الخمسة، بس موجودين في المنصة.</p>
          <ul className="extra-list">
            {extras.map((unit) => {
              const lessons = (unit.lessons ?? []).filter((l) => l.status === 'published');
              return (
                <li key={unit._id}>
                  <span className="extra-num">{unit.number}</span>
                  <span className="extra-title">{unit.title}</span>
                  <span className="extra-meta">{lessons.length} دروس</span>
                  {lessons[0] && (
                    <Link className="extra-link" to={`/stages/grade-1/lessons/${lessons[0].slug}`}>
                      ابدأ
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      )}

      <section className="school-track">
        <p className="school-kicker">مسار تطويرك الشخصي</p>
        <h2 className="school-h2">مسار البرمجة من الصفر (MERN)</h2>
        <p className="school-hint">مسار تطوير شخصي يجهّزك لسوق العمل، مستقل عن منهج المدرسة.</p>
        <p className="school-hint">
          HTML، CSS، JavaScript، React، Node.js، Express، MongoDB، Mongoose — بالتدرّج من الأساسيات حتى
          بناء مشاريع قابلة للتقديم في العمل.
        </p>
        <Link className="btn ghost" to="/learn/mern">
          افتح مسار البرمجة
        </Link>
      </section>
    </div>
  );
}
