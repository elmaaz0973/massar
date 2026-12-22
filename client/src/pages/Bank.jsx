import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import { useFetch } from '../useFetch.js';
import { Loading, ErrorBox } from '../components/State.jsx';
import { rankOf } from '../data/bankMessages.js';
import '../bank.css';

const Decoy = () => (
  <div className="bk-decoy" aria-hidden="true"><i style={{ width: '92%' }} /><i style={{ width: '70%' }} /><i style={{ width: '81%' }} /></div>
);

export default function Bank() {
  const { user } = useAuth();
  const [tick, setTick] = useState(0);
  const { data, loading, error } = useFetch(api.bank, [user?.id, tick]);

  if (loading) return <Loading />;
  if (error) return <ErrorBox message={error} />;

  const { units, me } = data;
  const totalQuestions = units.reduce((n, u) => n + (u.questionCount || 0), 0);
  const locked = units.filter((u) => !u.unlocked);
  const lockedReady = locked.filter((u) => u.ready);
  const rank = rankOf(me?.xp);

  return (
    <div className="bk-page">
      <h1>بنك أسئلة الترم الأول — الصف الأول الثانوي</h1>
      <p className="bk-sub">أسئلة بنمط الامتحان مع شرح فوري لكل إجابة. كل الأسئلة مجانية دلوقتي — {totalQuestions} سؤال على {units.length} وحدات.</p>

      {me ? (
        <div className="bk-me">
          <span className="bk-rank-e" aria-hidden="true">{rank.e}</span>
          <strong>{rank.title}</strong>
          <span className="bk-streak">{me.streakDays}<small>{me.streakDays === 1 ? 'يوم متواصل' : 'أيام متواصلة'}</small></span>
          <div className="bk-prog">
            <div className="bk-xp" role="progressbar" aria-valuenow={rank.progress} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${rank.progress}%` }} /></div>
            <small>{me.xp} نقطة{rank.next ? ` - فاضل ${rank.toNext} ونبقى ${rank.next.title} ${rank.next.e}` : ' - وصلت لأعلى لقب!'}</small>
          </div>
        </div>
      ) : (
        <div className="bk-guest"><Link to="/register">سجّل حساب</Link> أو <Link to="/login">ادخل</Link> عشان نحفظ نتايجك ونحسبلك النقاط والألقاب وأيام التزامك.</div>
      )}

      <div className="bk-units">
        {units.map((u) => {
          const best = me?.best?.[u.number];
          const meta = u.ready ? `${u.questionCount} سؤال - ${u.objectiveCount} موضوعي، ${u.essayCount} مقالي` : 'بيتجهّز دلوقتي';
          const head = (
            <>
              <span className="bk-num">{u.number}</span>
              <h3>{u.title}</h3>
              <span className="bk-meta">{meta}</span>
              <span className="bk-side">
                {u.unlocked && u.ready && best && <span className="bk-ring" style={{ '--p': best.percent }}><span>{best.percent}%</span></span>}
                {u.unlocked && u.ready && best?.partial && <span className="bk-meta">جزء من الوحدة</span>}
                {u.unlocked && u.ready && !best && <span className="bk-tag">ابدأ ←</span>}
                {!u.ready && <span className="bk-tag">قريبًا</span>}
              </span>
            </>
          );
          if (u.ready) return <Link key={u.number} to={`/bank/unit/${u.number}`} className="bk-unit open">{head}</Link>;
          return <div key={u.number} className="bk-unit locked soon">{head}<Decoy /></div>;
        })}
      </div>

    </div>
  );
}
