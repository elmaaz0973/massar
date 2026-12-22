import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { COLORS, useTheme } from '../theme.jsx';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { mode, color, setColor, toggleMode } = useTheme();
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const switchersRef = useRef(null);

  // ارتفاع الهيدر متسجّل على الجذر عشان أي شريط لاصق يتحرك معاه
  useEffect(() => {
    const setH = () => {
      const el = document.querySelector('.navbar');
      if (el) document.documentElement.style.setProperty('--nav-h', `${Math.round(el.getBoundingClientRect().height)}px`);
      document.documentElement.style.setProperty('--vw-c', `${document.documentElement.clientWidth}px`);
    };
    setH();
    const t = setTimeout(setH, 300);
    window.addEventListener('resize', setH);
    return () => { clearTimeout(t); window.removeEventListener('resize', setH); };
  }, []);

  // لوحة الألوان مقفولة افتراضياً، وأي ضغطة برّاها تقفلها
  useEffect(() => {
    if (!paletteOpen) return;
    const onDown = (e) => { if (switchersRef.current && !switchersRef.current.contains(e.target)) setPaletteOpen(false); };
    const onEsc = (e) => { if (e.key === 'Escape') setPaletteOpen(false); };
    document.addEventListener('pointerdown', onDown);
    document.addEventListener('keydown', onEsc);
    return () => { document.removeEventListener('pointerdown', onDown); document.removeEventListener('keydown', onEsc); };
  }, [paletteOpen]);

  // القائمة بتقفل لوحدها مع أي تنقّل
  useEffect(() => { setMenuOpen(false); }, [pathname]);
  useEffect(() => {
    if (!menuOpen) return;
    const onEsc = (e) => { if (e.key === 'Escape') setMenuOpen(false); };
    document.addEventListener('keydown', onEsc);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onEsc); document.body.style.overflow = ''; };
  }, [menuOpen]);

  // الدرج بيتعمل بـ portal على document.body — جوّه الهيدر كان backdrop-filter بيحبسه
  const drawer = menuOpen ? createPortal(
    <>
      <button type="button" className="drawer-scrim" aria-label="إغلاق القائمة" onClick={() => setMenuOpen(false)} />
      <aside id="site-drawer" className="site-drawer open" role="dialog" aria-modal="true" aria-label="أقسام الموقع">
        <div className="drawer-head">
          <span>أقسام الموقع</span>
          <button type="button" className="drawer-close" onClick={() => setMenuOpen(false)} aria-label="إغلاق">✕</button>
        </div>
        <nav className="drawer-nav">
          <NavLink to="/" end>الرئيسية</NavLink>
          <NavLink to="/stages/grade-1">الصف الأول الثانوي</NavLink>
          <NavLink to="/stages/grade-2">الصف الثاني الثانوي</NavLink>
          <NavLink to="/bank">بنك الأسئلة</NavLink>
          <NavLink to="/tools">الأدوات</NavLink>
        </nav>
        <div className="drawer-sep" />
        <nav className="drawer-nav">
          {user ? (
            <>
              <NavLink to="/me">تقدّمي</NavLink>
              {user.role === 'admin' && <NavLink to="/admin">لوحة التحكم</NavLink>}
              <button className="linklike drawer-linklike" onClick={() => { logout(); navigate('/'); }}>خروج</button>
            </>
          ) : (
            <>
              <NavLink to="/login">دخول</NavLink>
              <NavLink to="/register">حساب جديد</NavLink>
            </>
          )}
        </nav>
      </aside>
    </>,
    document.body,
  ) : null;

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          <Link to="/" className="brand" aria-label="مسار – الرئيسية">
            <picture><source srcSet="/brand/logo-sm.webp" type="image/webp" /><img src="/brand/logo-sm.png" alt="مسار" width="64" height="41" /></picture>
            <span>منصة التعلم الذاتي</span>
          </Link>
          <nav>
            <NavLink to="/" end>الرئيسية</NavLink>
            <NavLink to="/stages/grade-1">الصف الأول</NavLink>
            <NavLink to="/stages/grade-2">الصف الثاني</NavLink>
            <NavLink to="/bank">بنك الأسئلة</NavLink>
            <NavLink to="/tools">الأدوات</NavLink>
          </nav>
          <div className="theme-switchers" ref={switchersRef} role="group" aria-label="إعدادات المظهر">
            <button type="button" className="theme-icon" onClick={toggleMode} aria-label={mode === 'dark' ? 'التبديل إلى الوضع الفاتح' : 'التبديل إلى الوضع الداكن'} title={mode === 'dark' ? 'الوضع الفاتح' : 'الوضع الداكن'}>
              {mode === 'dark' ? '☀' : '☾'}
            </button>
            <button type="button" className="theme-icon palette-toggle" onClick={() => setPaletteOpen((o) => !o)} aria-label="اختيار لون المنصة" aria-expanded={paletteOpen} title="لون المنصة">🎨</button>
            <div className={`theme-colors${paletteOpen ? ' open' : ''}`}>
              {COLORS.map((c) => (
                <button key={c.id} type="button" className={`theme-btn ${c.id}${color === c.id ? ' active' : ''}`} onClick={() => { setColor(c.id); setPaletteOpen(false); }} aria-label={c.label} aria-pressed={color === c.id} title={c.label} />
              ))}
            </div>
          </div>
          <nav className="account">
            {user ? (
              <>
                <NavLink to="/me">تقدّمي</NavLink>
                {user.role === 'admin' && <NavLink to="/admin">لوحة التحكم</NavLink>}
                <button className="linklike" onClick={() => { logout(); navigate('/'); }}>خروج</button>
              </>
            ) : (
              <>
                <NavLink to="/login">دخول</NavLink>
                <Link className="btn small" to="/register">حساب جديد</Link>
              </>
            )}
          </nav>
          <button type="button" className="nav-burger" onClick={() => setMenuOpen(true)} aria-label="أقسام الموقع" aria-expanded={menuOpen} aria-controls="site-drawer">
            <span aria-hidden="true">☰</span>
          </button>
        </div>
      </header>
      {drawer}
    </>
  );
}
