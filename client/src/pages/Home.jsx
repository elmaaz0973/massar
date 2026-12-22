import robotSvg from '../components/robotSvg.js';
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useFetch } from '../useFetch.js';
import { learnSections } from '../data/learn.js';
import { Loading } from '../components/State.jsx';
import SectionGrid from '../components/SectionGrid.jsx';

export default function Home() {
  const { data, loading, error } = useFetch(api.stages, []);

  // ارتفاع الهيدر في متغيّر CSS عشان شريط الأقسام يلزق تحته بالظبط من غير فراغ أو تراكب
  useEffect(() => {
    const set = () => {
      const h = document.querySelector('.navbar')?.getBoundingClientRect().height || 0;
      document.documentElement.style.setProperty('--nav-h', `${Math.round(h)}px`);
    };
    set();
    window.addEventListener('resize', set);
    const t = window.setTimeout(set, 300);
    return () => { window.removeEventListener('resize', set); window.clearTimeout(t); };
  }, []);

  return (
    <>
      <SectionGrid sections={learnSections} asLinks linkTo={(sec) => `/learn/mern#section-${sec.id}`} />


      <section className="hero">
        <div className="robot hero-robot" aria-hidden="true" dangerouslySetInnerHTML={{ __html: robotSvg }} />
        <h1>تعلّم البرمجة والذكاء الاصطناعي بسهولة</h1>
        <p>شروحات مبسطة وتمارين وأدوات تفاعلية لكل مراحل الثانوية في نظام البكالوريا.</p>
      </section>

      <section className="exam-banner">
        <div>
          <p className="exam-eyebrow">الصف الأول الثانوي — الترم الأول</p>
          <h2 className="exam-title">جاهز لامتحان 5 يناير؟ اتدرب على بنك الأسئلة</h2>
          <p className="exam-sub">أسئلة بنمط الامتحان مع شرح فوري لكل إجابة. مجاني بالكامل وبدون حساب.</p>
        </div>
        <Link className="btn btn-primary exam-btn" to="/bank">امتحان الترم الأول — التدريب المجاني</Link>
      </section>

      <h2>اختر مرحلتك</h2>
      {loading && <Loading />}
      {error && (
        <div className="quiet-state">
          <p>الأقسام مش متاحة دلوقتي. جرّب تحدّث الصفحة بعد شوية.</p>
          <button type="button" className="btn ghost" onClick={() => window.location.reload()}>تحديث الصفحة</button>
        </div>
      )}
      <div className="grid">
        {data?.filter((s) => s.slug !== 'grade-3').map((s) => (
          <article key={s._id} className={`card ${s.comingSoon ? 'disabled' : ''}`}>
            <h3>{s.title}</h3>
            <p className="subject">{s.subject}</p>
            <p className="muted">{s.description.replace(/(\d+)\s*و\s*(\d+)/g, '$1، $2')}</p>
            {s.comingSoon ? (
              <span className="badge">قريباً</span>
            ) : (
              <>
                <p className="muted">{s.lessonsCount} درساً - المنشور {s.publishedCount}</p>
                <Link className="btn" to={`/stages/${s.slug}`}>ابدأ التعلم</Link>
              </>
            )}
          </article>
        ))}
        <article className="card">
          <h3>مسار البرمجة (MERN)</h3>
          <p className="subject">تطوير شخصي يجهّزك لسوق العمل</p>
          <p className="muted">HTML، CSS، JavaScript، React، Node.js، Express، MongoDB، Mongoose، بالتدرّج من الأساسيات حتى بناء مشاريع قابلة للتقديم في العمل.</p>
          <p className="muted">8 أقسام - من HTML حتى Mongoose</p>
          <Link className="btn" to="/learn/mern">ابدأ المسار</Link>
        </article>
      </div>
    </>
  );
}
