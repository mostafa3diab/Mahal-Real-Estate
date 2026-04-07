import React, { useState } from 'react';
import { User, Page, Language } from '../types';
import { t } from '../translations';

interface AuthPageProps {
  setPage: (page: Page) => void;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  lang: Language;
}

export function AuthPage({ setPage, setUser, lang }: AuthPageProps) {
  const [tab, setTab] = useState('login');
  const [role, setRole] = useState<'buyer' | 'seller'>('buyer');
  const [done, setDone] = useState(false);
  const [loginData, setLoginData] = useState({ email: '', pass: '' });
  const [regData, setRegData] = useState({ name: '', email: '', pass: '', confirm: '' });
  const [err, setErr] = useState('');

  const handleLogin = () => {
    if (!loginData.email) {
      setErr(lang === 'ar' ? 'يرجى إدخال البريد الإلكتروني' : 'Please enter email');
      return;
    }
    setErr('');
    if (loginData.email === 'admin@mahal.com') {
      setUser({ name: lang === 'ar' ? 'المدير' : 'Admin', email: loginData.email, role: 'admin' });
      setPage('admin-dash');
    } else {
      setUser({ name: lang === 'ar' ? 'أحمد محمد' : 'Ahmed Mohamed', email: loginData.email, role: 'owner' });
      setPage('owner-dash');
    }
  };

  const handleRegister = () => {
    if (!regData.name || !regData.email) {
      setErr(lang === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields');
      return;
    }
    if (regData.pass !== regData.confirm) {
      setErr(lang === 'ar' ? 'كلمتا المرور غير متطابقتين' : 'Passwords do not match');
      return;
    }
    setErr('');
    setDone(true);
    setTimeout(() => {
      setUser({ name: regData.name, email: regData.email, role: role === 'seller' ? 'owner' : 'buyer' });
      setPage(role === 'seller' ? 'owner-dash' : 'home');
    }, 2200);
  };

  return (
    <div className="auth-page" style={{ paddingTop: 66 }}>
      <div className="auth-left">
        <div className="auth-left-bg" />
        <div className="auth-left-content">
          <div className="auth-logo">Mahal</div>
          <p className="auth-tagline">{lang === 'ar' ? 'منصة العقارات الفاخرة' : 'Luxury Real Estate Platform'}</p>
          <div className="auth-quote">
            {lang === 'ar' ? (
              <>"اعثر على <em>المكان</em> الذي<br />تسمّيه وطناً"</>
            ) : (
              <>"Find the <em>place</em> you<br />call home"</>
            )}
          </div>
          <div style={{ marginTop: 32 }}>
            {[
              ['🛡️', lang === 'ar' ? 'آمن وموثوق' : 'Safe & Secure', lang === 'ar' ? 'بيانات مشفرة وخصوصية تامة' : 'Encrypted data and total privacy'],
              ['🔑', lang === 'ar' ? 'فرص استثمارية' : 'Investment Opportunities', lang === 'ar' ? 'أفضل العقارات بأفضل الأسعار' : 'Best properties at best prices'],
              ['📊', lang === 'ar' ? 'تحليلات ذكية' : 'Smart Analytics', lang === 'ar' ? 'إحصائيات السوق لاتخاذ قرارات مدروسة' : 'Market stats for informed decisions']
            ].map(([ic, t, tx]) => (
              <div className="auth-feat" key={t}>
                <div className="auth-feat-icon">{ic}</div>
                <div><div className="auth-feat-title">{t}</div><div className="auth-feat-text">{tx}</div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="auth-right">
        <div style={{ width: '100%', maxWidth: 420 }}>
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, color: 'var(--gold)', fontWeight: 600 }}>Mahal</div>
            <div style={{ fontSize: 15, color: 'var(--muted)', marginTop: 4 }}>
              {tab === 'login' ? (lang === 'ar' ? 'مرحباً بعودتك 👋' : 'Welcome back 👋') : (lang === 'ar' ? 'انضم إلى مجتمعنا ✨' : 'Join our community ✨')}
            </div>
          </div>
          <div className="auth-tabs">
            <button className={`auth-tab ${tab === 'login' ? 'active' : ''}`} onClick={() => { setTab('login'); setErr(''); }}>{t('auth.login', lang)}</button>
            <button className={`auth-tab ${tab === 'register' ? 'active' : ''}`} onClick={() => { setTab('register'); setErr(''); }}>{t('auth.register', lang)}</button>
          </div>

          {err && <div style={{ background: 'rgba(192,57,43,0.1)', border: '1px solid rgba(192,57,43,0.3)', borderRadius: 'var(--r)', padding: '10px 14px', fontSize: 13, color: '#e74c3c', marginBottom: 16 }}>⚠️ {err}</div>}

          {tab === 'login' ? (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="form-group">
                <label className="form-label">{t('auth.email', lang)}</label>
                <input className="form-input" type="email" placeholder="example@email.com" dir="ltr" value={loginData.email} onChange={e => setLoginData({ ...loginData, email: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">{t('auth.password', lang)}</label>
                <input className="form-input" type="password" placeholder="••••••••" dir="ltr" value={loginData.pass} onChange={e => setLoginData({ ...loginData, pass: e.target.value })} onKeyDown={e => e.key === 'Enter' && handleLogin()} />
              </div>
              <div style={{ textAlign: lang === 'ar' ? 'left' : 'right', marginBottom: 20 }}>
                <button style={{ background: 'none', border: 'none', color: 'var(--gold)', fontSize: 12, cursor: 'pointer', fontFamily: 'inherit' }}>{lang === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot password?'}</button>
              </div>
              <button className="btn-gold" onClick={handleLogin}>{t('auth.login', lang)}</button>
              <div style={{ textAlign: 'center', marginTop: 14, fontSize: 12, color: 'var(--muted)' }}>
                {lang === 'ar' ? 'تجربة:' : 'Try:'} <code style={{ color: 'var(--gold)' }}>admin@mahal.com</code> {lang === 'ar' ? 'للدخول كمدير' : 'to login as admin'}
              </div>
            </div>
          ) : done ? (
            <div className="auth-success">
              <div className="auth-success-icon">🎉</div>
              <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{lang === 'ar' ? 'تم إنشاء حسابك!' : 'Account created!'}</div>
              <div style={{ color: 'var(--muted)', fontSize: 14 }}>{lang === 'ar' ? 'جارٍ تحويلك...' : 'Redirecting...'}</div>
            </div>
          ) : (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="form-group">
                <label className="form-label">{t('auth.name', lang)}</label>
                <input className="form-input" placeholder={lang === 'ar' ? 'محمد أحمد' : 'John Doe'} value={regData.name} onChange={e => setRegData({ ...regData, name: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">{t('auth.email', lang)}</label>
                <input className="form-input" type="email" placeholder="example@email.com" dir="ltr" value={regData.email} onChange={e => setRegData({ ...regData, email: e.target.value })} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">{t('auth.password', lang)}</label>
                  <input className="form-input" type="password" placeholder="••••••••" dir="ltr" value={regData.pass} onChange={e => setRegData({ ...regData, pass: e.target.value })} />
                </div>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}</label>
                  <input className="form-input" type="password" placeholder="••••••••" dir="ltr" value={regData.confirm} onChange={e => setRegData({ ...regData, confirm: e.target.value })} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">{lang === 'ar' ? 'نوع الحساب' : 'Account Type'}</label>
                <div className="auth-type-selector">
                  {[
                    ['buyer', '🏠', lang === 'ar' ? 'مشتري / مستأجر' : 'Buyer / Tenant', lang === 'ar' ? 'أبحث عن عقار' : 'Looking for property'],
                    ['seller', '🏢', lang === 'ar' ? 'مالك / بائع' : 'Owner / Seller', lang === 'ar' ? 'لديّ عقارات للعرض' : 'Have properties to list']
                  ].map(([v, ic, l, s]) => (
                    <div key={v} className={`type-option ${role === v ? 'selected' : ''}`} onClick={() => setRole(v as 'buyer' | 'seller')}>
                      <div className="type-option-icon">{ic}</div>
                      <div className="type-option-label">{l}</div>
                      <div className="type-option-sub">{s}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button className="btn-gold" onClick={handleRegister}>{t('auth.register', lang)} 🚀</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
