import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <nav className="footer-links" aria-label="روابط الموقع">
        <Link to="/about">عن الموقع</Link>
        <Link to="/privacy">سياسة الخصوصية</Link>
        <a href="mailto:elmaaz95@gmail.com">تواصل</a>
      </nav>
      <p className="footer-credit">Designed &amp; developed by Ahmed Elmaaz</p>
    </footer>
  );
}
