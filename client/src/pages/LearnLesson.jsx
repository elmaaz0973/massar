import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { learnLessonBodies, learnSections, allChapters, allLessons } from '../data/learn.js';
import CodeEditor from '../components/learn/CodeEditor.jsx';
import LearnPreview from '../components/learn/LearnPreview.jsx';
import SectionGrid from '../components/SectionGrid.jsx';

// الأقسام اللي محررها HTML فعلاً — الباقي بيتنفذ في التيرمنال
const PREVIEW_SECTIONS = ['html', 'css', 'javascript', 'react'];
import LearnSnippet from '../components/learn/LearnSnippet.jsx';
import LearnFireworks from '../components/learn/LearnFireworks.jsx';
import { buildPreviewDoc } from '../lib/learn-preview.js';
import '../learn.css';

function RichText({ html, as: Tag = 'span', className }) {
  // نصوص الدروس بتتكتب بإيدنا في data/learn.js، فيها وسوم <code> بسيطة
  return <Tag className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function Block({ block }) {
  if (block.type === 'p') return <RichText html={block.text} as="p" />;
  if (block.type === 'h3') return <h3>{block.text}</h3>;
  if (block.type === 'list') {
    return (
      <ul className="prose-list">
        {block.items.map((item, i) => (
          <li key={i}>
            <RichText html={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.type === 'code') {
    return (
      <figure className="snippet">
        {block.caption && <figcaption className="snippet-cap">{block.caption}</figcaption>}
        <pre dir="ltr">
          <LearnSnippet code={block.code} />
        </pre>
      </figure>
    );
  }
  if (block.type === 'cheer') {
    return (
      <aside className="cheer">
        <span className="cheer-mark" aria-hidden="true">
          &gt;
        </span>
        <span>{block.text}</span>
      </aside>
    );
  }
  if (block.type === 'run') {
    return (
      <div className="run-block">
        <span className="run-label">{block.label || 'شغّل في الترمنال'}</span>
        <pre dir="ltr">
          <code>{block.code}</code>
        </pre>
      </div>
    );
  }
  if (block.type === 'check') {
    return (
      <aside className="check-block">
        <span className="check-label">{block.label || 'إزاي تعرف إنك ظبطت'}</span>
        <ul className="prose-list">
          {block.items.map((item, i) => (
            <li key={i}>
              <RichText html={item} />
            </li>
          ))}
        </ul>
      </aside>
    );
  }
  if (block.type === 'tip') {
    return (
      <aside className="tip">
        <span className="tip-label">{block.label}</span>
        <RichText html={block.text} as="p" />
      </aside>
    );
  }
  return null;
}

function Sidebar({ currentId, chapterTitle, open, onToggle, chapters, sectionId, sectionName }) {
  return (
    <aside className={`lesson-side ${open ? 'is-open' : ''}`}>
      <button type="button" className="toc-toggle" onClick={onToggle} aria-expanded={open} aria-controls="lesson-toc">
        <span className="toc-label">محتوى القسم</span>
        <span className="toc-current">{chapterTitle}</span>
        <svg className="toc-chevron" viewBox="0 0 16 16" aria-hidden="true">
          <path d="M4 6.5 8 10.5l4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>

      <div className="side-body" id="lesson-toc">
        <p className="side-head">
          <span>{sectionName}</span>
          <span className="side-head-count">{chapters.reduce((sum, chapter) => sum + chapter.lessons.length, 0)} درس</span>
        </p>
        <nav aria-label="دروس القسم">
          {chapters.map((chapter) => (
            <div className="side-chapter" key={chapter.title}>
              <p className="side-chapter-title">{chapter.title}</p>
              <ul className="side-lessons">
                {chapter.lessons.map((item) => (
                  <li key={item.id}>
                    {item.state === 'open' ? (
                      <Link
                        className={`side-lesson ${item.id === currentId ? 'is-current' : ''}`}
                        to={`/learn/mern/${sectionId}/${item.id}`}
                        aria-current={item.id === currentId ? 'page' : undefined}
                      >
                        {item.title}
                      </Link>
                    ) : (
                      <span className="side-lesson is-soon">{item.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}

const VISITED_KEY = 'massar-learn-visited';
const readVisited = () => {
  try { return new Set(JSON.parse(localStorage.getItem(VISITED_KEY) || '[]')); } catch { return new Set(); }
};
const writeVisited = (set) => {
  try { localStorage.setItem(VISITED_KEY, JSON.stringify([...set])); } catch { /* التخزين مقفول */ }
};

function ChapterDone({ chapterTitle, lessonId, chapterLessonIds }) {
  const ids = chapterLessonIds || [];
  const [visited, setVisited] = useState(() => readVisited());
  const doneInChapter = ids.filter((id) => visited.has(id)).length;
  const celebrated = ids.length > 0 ? doneInChapter >= ids.length : visited.has(lessonId);
  const [showFireworks, setShowFireworks] = useState(false);

  const celebrate = () => {
    const next = readVisited();
    next.add(lessonId);
    writeVisited(next);
    setVisited(next);
    setCelebrated(true);
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm) setShowFireworks(true);
  };

  return (
    <section className={`chapter-done ${celebrated ? 'is-done' : ''}`}>
      {showFireworks && <LearnFireworks onDone={() => setShowFireworks(false)} />}
      <p className="done-eyebrow">{celebrated ? 'الباب خلص' : `آخر خطوة في الباب (${doneInChapter}/${ids.length || 1})`}</p>
      {celebrated ? (
        <>
          <p className="done-line">برافو عليك. خلّصت باب «{chapterTitle}» بإيدك.</p>
          <p className="done-sub">
            مش مطلوب منك تحفظ حاجة، بس اكتب السطرين تاني بكرة من دماغك وهتلاقيهم لسه معاك. الباب الجاي هتبدأ فيه تعمل حاجات أشكل.
          </p>
        </>
      ) : (
        <>
          <p className="done-line">خلصت الدرس ده؟</p>
          <p className="done-sub">علّم على الدرس ده، ولما تخلّص كل دروس الباب هنقولك إن الباب خلص.</p>
          <button type="button" className="btn btn-primary done-btn" onClick={celebrate}>
            علّم إنك خلّصت الدرس
          </button>
        </>
      )}
    </section>
  );
}

export default function LearnLesson() {
  const { sectionSlug, lessonSlug } = useParams();
  const section = learnSections.find((item) => item.id === sectionSlug);
  const lesson = learnLessonBodies[lessonSlug];

  const [code, setCode] = useState(() => (lesson ? lesson.starterCode : ''));
  const [srcDoc, setSrcDoc] = useState(() => (lesson ? buildPreviewDoc(lesson.starterCode) : ''));
  const [runCount, setRunCount] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);

  if (!section || !lesson) {
    return (
      <div className="learn">
        <p className="state">الدرس ده مش موجود.</p>
        <p>
          <Link to="/learn/mern">رجوع لمسار البرمجة</Link>
        </p>
      </div>
    );
  }

  const run = () => {
    setSrcDoc(buildPreviewDoc(code));
    setRunCount((n) => n + 1);
  };

  const chapters = section.chapters || [];
  const sectionLessons = chapters.length
    ? chapters.flatMap((chapter) => chapter.lessons)
    : section.lessons || [];
  const chapter = allChapters.find((item) => item.lessons.some((l) => l.id === lesson.id)) || chapters[0];
  const index = sectionLessons.findIndex((item) => item.id === lesson.id);
  const prev = index > 0 ? sectionLessons[index - 1] : null;
  const next = sectionLessons[index + 1];
  // آخر درس في القسم: نكمّل على أول درس في القسم اللي بعده
  const sectionIndex = learnSections.findIndex((s) => s.id === section.id);
  const nextSection = learnSections.slice(sectionIndex + 1).find((s) => s.state === 'open' && (s.chapters || s.lessons));
  const nextSectionFirst = nextSection
    ? ((nextSection.chapters || []).flatMap((c) => c.lessons).length
        ? (nextSection.chapters || []).flatMap((c) => c.lessons)[0]
        : (nextSection.lessons || [])[0])
    : null;

  // زمن القراية بيتحسب من عدد كلمات الشرح الفعلي، مش مكتوب في الداتا
  const readMinutes = (() => {
    const parts = [lesson.lead];
    for (const block of lesson.blocks || []) {
      if (block.type === 'code') continue;
      if (block.text) parts.push(block.text);
      if (block.items) parts.push(block.items.join(' '));
      if (block.caption) parts.push(block.caption);
    }
    if (lesson.exercise) {
      if (lesson.exercise.intro) parts.push(lesson.exercise.intro);
      if (lesson.exercise.steps) parts.push(lesson.exercise.steps.join(' '));
      if (lesson.exercise.hint) parts.push(lesson.exercise.hint);
    }
    const text = parts.filter(Boolean).join(' ').replace(/<[^>]+>/g, ' ');
    const words = (text.match(/[\u0600-\u06FF]+/g) || []).length;
    const codeBlocks = (lesson.blocks || []).filter((block) => block.type === 'code' || block.type === 'run').length;
    // 110 كلمة في الدقيقة للشرح التقني + نص دقيقة لكل بلوك كود
    return Math.max(2, Math.round(words / 110 + codeBlocks * 0.5));
  })();
  const lessonNumber = String(index + 1).padStart(2, '0');

  return (
    <div className="learn">
      <SectionGrid sections={learnSections} asLinks linkTo={(sec) => `/learn/mern#section-${sec.id}`} />
      <div className="lesson-wrap">
        <nav className="crumbs" aria-label="مسار التنقل">
          <Link to="/">الرئيسية</Link>
          <span className="sep">/</span>
          <Link to="/learn/mern">المسار</Link>
          <span className="sep">/</span>
          <span>{chapter.title}</span>
          <span className="sep">/</span>
          <span className="crumbs-current">الدرس {lessonNumber}</span>
        </nav>

        <div className="lesson-layout">
          <Sidebar
            currentId={lesson.id}
            chapterTitle={chapter ? chapter.title : section.name}
            open={tocOpen}
            onToggle={() => setTocOpen((v) => !v)}
            chapters={chapters}
            sectionId={section.id}
            sectionName={section.name}
          />

          <div className="lesson-main">
            <header className="lesson-head">
              <p className="lesson-kicker">{lesson.kicker || `${section.name} · الدرس ${lessonNumber}`}</p>
              <h1 className="lesson-title">{lesson.title}</h1>
              <p className="lesson-lead">{lesson.lead}</p>
              <div className="lesson-meta">
                <span>{readMinutes} دقيقة قراية</span>
                <span className="meta-sep" aria-hidden="true" />
                <span>مستوى: مبتدئ</span>
                <span className="meta-sep" aria-hidden="true" />
                <span>محتاجش أي خبرة قبل كده</span>
              </div>
            </header>

            <article className="prose">
              {lesson.blocks.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </article>

            {PREVIEW_SECTIONS.includes(section.id) ? (
            <div className="work">
              <section className="panel editor-panel" aria-label="محرر الكود">
                <div className="panel-bar">
                  <span className="file-tab">
                    <span className="file-dot" aria-hidden="true" />
                    index.html
                  </span>
                  <kbd className="run-hint">Ctrl + Enter</kbd>
                  <button type="button" className="run-btn" onClick={run}>
                    <svg viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M2 1.4v9.2l8.2-4.6z" fill="currentColor" />
                    </svg>
                    تشغيل الكود
                  </button>
                </div>
                <div className="editor-host" dir="ltr">
                  <CodeEditor value={code} onChange={setCode} onRun={run} />
                </div>
              </section>

              <LearnPreview srcDoc={srcDoc} runCount={runCount} />
            </div>
            ) : null}

            <section className="exercise">
              <div className="exercise-head">
                <h2>{PREVIEW_SECTIONS.includes(section.id) ? lesson.exercise.title : lesson.exercise.title.replace('على المحرر', 'في الترمنال')}</h2>
                <span className="exercise-badge">{PREVIEW_SECTIONS.includes(section.id) ? 'على المحرر' : 'في الترمنال'}</span>
              </div>
              <p>{lesson.exercise.intro}</p>
              <ol className="steps">
                {lesson.exercise.steps.map((step, i) => (
                  <li key={i}>
                    <RichText html={step} />
                  </li>
                ))}
              </ol>
              <p className="exercise-hint">
                <span className="hint-label">لو حصلت مشكلة</span>
                <RichText html={lesson.exercise.hint} />
              </p>
            </section>

            <ChapterDone chapterTitle={chapter.title} lessonId={lesson.id} chapterLessonIds={sectionLessons.map((l) => l.id)} />

            <nav className="lesson-nav" aria-label="تنقل الدروس">
              <Link className="nav-btn" to="/learn/mern">
                <svg viewBox="0 0 16 16" aria-hidden="true">
                  <path d="M6.5 3.5 11 8l-4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                رجوع للمسار
              </Link>

              {prev && prev.state === 'open' && (
                <Link className="nav-btn nav-btn-prev" to={`/learn/mern/${section.id}/${prev.id}`}>
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  الدرس السابق: {prev.title}
                </Link>
              )}

              {!next && nextSectionFirst && (
                <Link className="nav-btn nav-btn-next is-open" to={`/learn/mern/${nextSection.id}/${nextSectionFirst.id}`}>
                  القسم التالي: {nextSection.name}
                  <svg viewBox="0 0 16 16" aria-hidden="true">
                    <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              )}
              {!next && !nextSectionFirst && (
                <span className="nav-btn nav-btn-next is-soon">وصلت لآخر درس في المسار</span>
              )}
              {next &&
                (next.state === 'open' ? (
                  <Link className="nav-btn nav-btn-next is-open" to={`/learn/mern/${section.id}/${next.id}`}>
                    الدرس التالي: {next.title}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                ) : (
                  <span className="nav-btn nav-btn-next is-soon">
                    الدرس التالي: {next.title}
                    <span className="nav-soon">قريب</span>
                  </span>
                ))}
            </nav>
          </div>
        </div>
      </div>
    </div>
  );
}
