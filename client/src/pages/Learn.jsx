import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { learnSections, allChapters, allLessons } from '../data/learn.js';
import '../learn.css';
import SectionGrid from '../components/SectionGrid.jsx';

function topicsLine(section) {
  return section.topics
    .map((topic) => (topic.label ? `${topic.label}: ${topic.items.join('، ')}` : topic.items.join('، ')))
    .join(' - ');
}

function LessonRow({ section, lesson, number }) {
  const inner = (
    <>
      <span className="syl-num">{String(number).padStart(2, '0')}</span>
      <span className="syl-body">
        <span className="syl-title">{lesson.title}</span>
        <span className="syl-desc">{lesson.desc}</span>
      </span>
      <span className={`syl-state ${lesson.state === 'open' ? 'is-open' : ''}`}>
        {lesson.state === 'open' ? 'متاح' : 'قريب'}
      </span>
    </>
  );

  return (
    <li>
      {lesson.state === 'open' ? (
        <Link className="syl is-open" to={`/learn/mern/${section.id}/${lesson.id}`}>
          {inner}
        </Link>
      ) : (
        <div className="syl">{inner}</div>
      )}
    </li>
  );
}

function SectionStrip({ activeId, onJump }) {
  return <SectionGrid sections={learnSections} activeId={activeId} onSelect={onJump} />;
}

function Section({ section, open, onToggle }) {
  const flatLessons = section.lessons || [];
  const chapters = section.chapters || [];
  const total = chapters.length
    ? chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0)
    : flatLessons.length;

  let counter = 0;

  return (
    <li
      id={`section-${section.id}`}
      className={`section ${open ? 'is-open' : ''} ${section.state === 'open' ? 'is-available' : ''}`}
    >
      <button
        type="button"
        className="section-head"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`${section.id}-body`}
      >
        <span className="section-num">{section.order}</span>
        <span className="section-title" dir="auto">
          {section.name}
        </span>
        <span className="section-count">{total} درس</span>
        <span className={`section-state ${section.state === 'open' ? 'state-open' : 'state-soon'}`}>
          {section.state === 'open' ? 'متاح' : 'قريب'}
        </span>
        <svg className="section-chevron" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 6.5 8 10.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      {open && (
        <div className="section-body" id={`${section.id}-body`}>
          <p className="topics-line">
            <span className="topics-label">المواضيع</span>
            <span dir="auto">{topicsLine(section)}</span>
          </p>

          {chapters.length > 0 && (
            <div className="chapters">
              {chapters.map((chapter, chapterIndex) => (
                <div className="chapter" key={chapter.title}>
                  <p className="chapter-title">
                    <span className="chapter-num">{String(chapterIndex + 1).padStart(2, '0')}</span>
                    {chapter.title}
                  </p>
                  <ol className="syllabus">
                    {chapter.lessons.map((lesson) => {
                      counter += 1;
                      return <LessonRow key={lesson.id} section={section} lesson={lesson} number={counter} />;
                    })}
                  </ol>
                </div>
              ))}
            </div>
          )}

          {chapters.length === 0 && (
            <ol className="syllabus">
              {flatLessons.map((lesson, index) => (
                <LessonRow key={lesson.title} section={section} lesson={lesson} number={index + 1} />
              ))}
            </ol>
          )}

          {section.project && (
            <p className="section-project">
              <span className="project-label">مشروع القسم</span>
              <span dir="auto">{section.project}</span>
            </p>
          )}
        </div>
      )}
    </li>
  );
}

export default function Learn() {
  const [openIds, setOpenIds] = useState(() => ['html']);
  const [activeId, setActiveId] = useState(() => learnSections[0].id);
  const pageRef = useRef(null);
  const stripRef = useRef(null);
  const spyRef = useRef(() => {});

  // فتح القسم والانتقال له لما نيجي من شريط الأقسام في الرئيسية (#section-<id>)
  useEffect(() => {
    const id = window.location.hash.replace('#section-', '');
    if (!id) return;
    setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
    const t = window.setTimeout(() => {
      document.getElementById(`section-${id}`)?.scrollIntoView({ block: 'start' });
    }, 250);
    return () => window.clearTimeout(t);
  }, []);

  const toggle = (id) => {
    setOpenIds((current) => (current.includes(id) ? current.filter((x) => x !== id) : [...current, id]));
    window.requestAnimationFrame(() => spyRef.current());
  };

  const jump = (id) => {
    setOpenIds((current) => (current.includes(id) ? current : [...current, id]));
    setActiveId(id);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(`section-${id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.setTimeout(() => spyRef.current(), 420);
    });
  };

  // ارتفاع الشريط العلوي الثابت، عشان الشريط يلزق تحته والانتقال ميتغطاش
  useLayoutEffect(() => {
    const measure = () => {
      const nav = document.querySelector('.navbar');
      const height = nav ? Math.round(nav.getBoundingClientRect().height) : 68;
      if (pageRef.current) pageRef.current.style.setProperty('--learn-nav-h', `${height}px`);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  // القسم الحالي بيتظلل مع السكرول
  useEffect(() => {
    const ids = learnSections.map((section) => section.id);
    const onScroll = () => {
      const nav = document.querySelector('.navbar');
      const navH = nav ? nav.getBoundingClientRect().height : 68;
      const stripH = stripRef.current ? stripRef.current.offsetHeight : 64;
      const line = navH + stripH + 24;
      let current = ids[0];
      ids.forEach((id) => {
        const el = document.getElementById(`section-${id}`);
        if (el && el.getBoundingClientRect().top - line <= 0) current = id;
      });
      setActiveId(current);
    };
    spyRef.current = onScroll;
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // خلي البطاقة النشطة تفضل ظاهرة جوه الشريط
  useEffect(() => {
    const pill = stripRef.current && stripRef.current.querySelector('.sec-pill.is-active');
    if (pill) pill.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  }, [activeId]);

  const firstLesson = allLessons.find((lesson) => lesson.state === 'open');

  return (
    <div className="learn" ref={pageRef}>
      <SectionStrip activeId={activeId} onJump={jump} stripRef={stripRef} />

      <section className="hero">
        <p className="eyebrow">مسار MERN Stack</p>
        <h1 className="hero-title">المسار كامل من <bdi>HTML</bdi> لحد <bdi>Mongoose</bdi> خطوة بخطوة.</h1>
        <p className="hero-lead">8 أقسام بالترتيب. كل قسم مقسّم أبواب، وفي كل باب دروسه، وفي آخر القسم مشروعه.</p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to={`/learn/mern/html/${firstLesson.id}`}>
            ابدأ الدرس الأول
            <svg viewBox="0 0 16 16" aria-hidden="true" className="btn-arrow">
              <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <span className="hero-note">متاح دلوقتي: <span className="hero-open" dir="ltr">{learnSections.filter((x) => x.state === 'open').map((x) => x.name).join(' - ')}</span></span>
        </div>
        <ul className="meta-row">
          <li>
            <span className="meta-key">8</span> أقسام
          </li>
          <li>
            <span className="meta-key">{allLessons.length}</span> درسًا في <span className="meta-key">{allChapters.length}</span> بابًا
          </li>
        </ul>
      </section>

      <div className="sec-head">
        <h2 className="sec-title">الأقسام</h2>
        <span className="sec-hint">دوس على أي قسم تشوف دروسه</span>
      </div>

      <ol className="section-list">
        {learnSections.map((section) => (
          <Section
            section={section}
            key={section.id}
            open={openIds.includes(section.id)}
            onToggle={() => toggle(section.id)}
          />
        ))}
      </ol>
    </div>
  );
}
