import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';

// أسماء كاملة تحت الأيقونات — زي ما أحمد طلبها
const NAMES = {
  html: 'HTML',
  css: 'CSS',
  javascript: 'JavaScript',
  react: 'React',
  node: 'Node.js',
  express: 'Express',
  mongodb: 'MongoDB',
  mongoose: 'Mongoose',
};

export default function SectionGrid({ sections, activeId, onSelect, asLinks = false, linkTo }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty('--strip-h', `${Math.round(el.getBoundingClientRect().height)}px`);
    set();
    window.addEventListener('resize', set);
    const t = window.setTimeout(set, 400);
    return () => { window.removeEventListener('resize', set); window.clearTimeout(t); };
  }, []);

  // شريط بيتحرك لوحده من اليمين لليسار، وبيقف مع اللمس أو الماوس
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) return undefined;
    let paused = false;
    let raf = 0;
    const half = () => el.scrollWidth / 2;
    const start = () => { el.scrollLeft = -half(); };
    start();
    const tick = () => {
      // لو المحتوى بيسع الشاشة أصلاً (ديسكتوب) مفيش داعي للحركة
      if (!paused && el.scrollWidth > el.clientWidth + 4) {
        el.scrollLeft += 0.5;                 // في RTL الرقم بيزيد ناحية الصفر = المحتوى بيتحرك لليسار
        if (el.scrollLeft >= -1) el.scrollLeft = -half();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    const pause = () => { paused = true; };
    const resume = () => { paused = false; };
    el.addEventListener('pointerenter', pause);
    el.addEventListener('pointerleave', resume);
    el.addEventListener('pointerdown', pause);
    el.addEventListener('pointerup', resume);
    el.addEventListener('touchstart', pause, { passive: true });
    el.addEventListener('touchend', resume);
    el.addEventListener('focusin', pause);
    el.addEventListener('focusout', resume);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerenter', pause);
      el.removeEventListener('pointerleave', resume);
      el.removeEventListener('pointerdown', pause);
      el.removeEventListener('pointerup', resume);
      el.removeEventListener('touchstart', pause);
      el.removeEventListener('touchend', resume);
      el.removeEventListener('focusin', pause);
      el.removeEventListener('focusout', resume);
    };
  }, []);

  // القسم النشط يفضل ظاهر في الشريط بعد أي قفزة
  useEffect(() => {
    if (!activeId || !ref.current) return;
    const el = ref.current.querySelector('.sg-item.is-active');
    if (el) el.scrollIntoView({ inline: 'center', block: 'nearest' });
  }, [activeId]);

  const item = (section, copy) => {
    const inner = <span className="sg-label">{NAMES[section.id] || section.name}</span>;
    const cls = `sg-item${activeId === section.id ? ' is-active' : ''}`;
    return (
      <li key={`${section.id}-${copy}`} aria-hidden={copy ? 'true' : undefined}>
        {asLinks ? (
          <Link className={cls} to={linkTo ? linkTo(section) : `/learn/mern#section-${section.id}`}
            aria-label={section.name} title={section.name} tabIndex={copy ? -1 : undefined}>{inner}</Link>
        ) : (
          <button type="button" className={cls} onClick={() => onSelect && onSelect(section.id)}
            aria-label={section.name} title={section.name} tabIndex={copy ? -1 : undefined}
            aria-current={activeId === section.id ? 'true' : undefined}>{inner}</button>
        )}
      </li>
    );
  };

  // الشريط بيتعمله portal على body: أي أب فيه backdrop-filter بيخلي position:fixed يتعلّق بيه مش بالشاشة
  const bar = (
      <div className="sg-strip" ref={ref} role="navigation" aria-label="أقسام مسار البرمجة">
        <ul className="sg-inner">
          {sections.map((s) => item(s, 0))}
          {sections.map((s) => item(s, 1))}
        </ul>
      </div>
  );

  return (
    <>
      {createPortal(bar, document.body)}
      <div className="sg-spacer" aria-hidden="true" />
    </>
  );
}
