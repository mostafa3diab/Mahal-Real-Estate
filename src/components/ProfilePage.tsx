import React, { useState } from 'react';
import { User, Page, Property, Language } from '../types';
import { MOCK_PROPERTIES } from '../constants';
import { Pill } from './Common';
import { t, translateTerm } from '../translations';

interface ProfilePageProps {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  setPage: (page: Page) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  favorites: number[];
  lang: Language;
}

export function ProfilePage({ user, setUser, setPage, showToast, favorites, lang }: ProfilePageProps) {
  const [tab, setTab] = useState('info');
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ 
    name: user?.name || '', 
    phone: '01001234567', 
    city: lang === 'ar' ? 'القاهرة' : 'Cairo', 
    bio: lang === 'ar' ? 'مستخدم في منصة Mahal للعقارات الفاخرة.' : 'User on the Mahal luxury real estate platform.' 
  });
  const [saved, setSaved] = useState(false);

  if (!user) {
    return (
      <div className="page">
        <div className="section" style={{ textAlign: 'center', padding: '120px 40px' }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>👤</div>
          <p style={{ color: 'var(--muted)', marginBottom: 28 }}>{lang === 'ar' ? 'يجب تسجيل الدخول أولاً' : 'Please login first'}</p>
          <button className="fbtn" onClick={() => setPage('auth')}>{t('nav.login', lang)}</button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    setUser(u => u ? { ...u, name: form.name } : null);
    setSaved(true);
    setEditing(false);
    showToast(lang === 'ar' ? 'تم حفظ البيانات بنجاح!' : 'Data saved successfully!');
    setTimeout(() => setSaved(false), 2000);
  };

  const myProps = MOCK_PROPERTIES.filter(p => p.ownerEmail === 'ahmed@owner.com');
  const favProps = MOCK_PROPERTIES.filter(p => favorites.includes(p.id));
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  return (
    <div className="page">
      <div className="profile-cover">
        <div className="profile-cover-bg" />
        <div className="profile-cover-grid" />
      </div>

      <div className="profile-body">
        <div className="profile-avatar-row">
          <div className="profile-avatar">{user.name[0]}</div>
          <div>
            <div className="profile-name">{user.name}</div>
            <div className="profile-role">
              {user.role === 'admin' ? (lang === 'ar' ? '🔐 مدير النظام' : '🔐 Admin') : 
               user.role === 'owner' ? (lang === 'ar' ? '🏠 مالك عقارات' : '🏠 Property Owner') : 
               (lang === 'ar' ? '👤 مستخدم' : '👤 User')}
            </div>
          </div>
          <button className="fbtn" style={{ [lang === 'ar' ? 'marginRight' : 'marginLeft']: 'auto', padding: '9px 22px', fontSize: 13 }} onClick={() => setEditing(!editing)}>
            {editing ? (lang === 'ar' ? '✕ إلغاء' : '✕ Cancel') : (lang === 'ar' ? '✏️ تعديل الملف' : '✏️ Edit Profile')}
          </button>
        </div>

        <div className="profile-tabs">
          {[
            ['info', lang === 'ar' ? 'معلوماتي' : 'My Info'],
            ['activity', lang === 'ar' ? 'النشاط' : 'Activity'],
            ['security', lang === 'ar' ? 'الأمان' : 'Security']
          ].map(([k, l]) => (
            <button key={k} className={`profile-tab ${tab === k ? 'active' : ''}`} onClick={() => setTab(k)}>{l}</button>
          ))}
        </div>

        <div className="profile-grid">
          <div>
            <div className="profile-card">
              <div className="profile-card-title">{lang === 'ar' ? 'ملخص الحساب' : 'Account Summary'}</div>
              <div className="profile-info-row">
                <span className="profile-info-label">{lang === 'ar' ? 'الحالة' : 'Status'}</span>
                <Pill variant="green">{lang === 'ar' ? 'نشط' : 'Active'}</Pill>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-label">{lang === 'ar' ? 'نوع الحساب' : 'Account Type'}</span>
                <span className="profile-info-val">
                  {user.role === 'admin' ? (lang === 'ar' ? 'مدير' : 'Admin') : (lang === 'ar' ? 'مالك' : 'Owner')}
                </span>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-label">{lang === 'ar' ? 'عقارات محفوظة' : 'Saved Properties'}</span>
                <span className="profile-info-val" style={{ color: 'var(--gold)' }}>{favProps.length}</span>
              </div>
              {user.role !== 'admin' && (
                <div className="profile-info-row">
                  <span className="profile-info-label">{lang === 'ar' ? 'عقاراتي' : 'My Properties'}</span>
                  <span className="profile-info-val" style={{ color: 'var(--gold)' }}>{myProps.length}</span>
                </div>
              )}
              <div className="profile-info-row">
                <span className="profile-info-label">{lang === 'ar' ? 'تاريخ الانضمام' : 'Join Date'}</span>
                <span className="profile-info-val">{lang === 'ar' ? 'يناير 2023' : 'January 2023'}</span>
              </div>
            </div>
            <div className="profile-card">
              <div className="profile-card-title">{lang === 'ar' ? 'روابط سريعة' : 'Quick Links'}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {[
                  ['❤️', lang === 'ar' ? 'المفضلة' : 'Favorites', 'favorites'],
                  ['📊', lang === 'ar' ? 'لوحتي' : 'Dashboard', user.role === 'admin' ? 'admin-dash' : 'owner-dash'],
                  ['🏠', lang === 'ar' ? 'العقارات' : 'Properties', 'properties']
                ].map(([ic, l, pg]) => (
                  <button
                    key={pg}
                    onClick={() => setPage(pg as Page)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '10px 12px',
                      background: 'var(--onyx3)',
                      border: '1px solid var(--border)',
                      borderRadius: 'var(--r)',
                      color: 'var(--cream-dk)',
                      fontSize: 13,
                      cursor: 'pointer',
                      transition: 'var(--trans)',
                      textAlign: lang === 'ar' ? 'right' : 'left',
                      width: '100%'
                    }}
                  >
                    {ic} {l}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div>
            {tab === 'info' && (
              <div className="profile-card profile-edit-form">
                <div className="profile-card-title" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  {lang === 'ar' ? 'البيانات الشخصية' : 'Personal Information'}
                  {saved && <Pill variant="green">✓ {lang === 'ar' ? 'تم الحفظ' : 'Saved'}</Pill>}
                </div>
                {editing ? (
                  <>
                    <div className="form-row">
                      <div className="form-group">
                        <label className="form-label">{lang === 'ar' ? 'الاسم الكامل' : 'Full Name'}</label>
                        <input className="form-input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                      </div>
                      <div className="form-group">
                        <label className="form-label">{lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
                        <input className="form-input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} dir="ltr" />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}</label>
                      <input className="form-input" value={user.email} disabled style={{ opacity: 0.5 }} dir="ltr" />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'المدينة' : 'City'}</label>
                      <select className="form-select" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })}>
                        {(lang === 'ar' ? ['القاهرة', 'الجيزة', 'الإسكندرية', 'الشرقية', 'أسيوط'] : ['Cairo', 'Giza', 'Alexandria', 'Sharqia', 'Assiut']).map(c => <option key={c}>{c}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'نبذة شخصية' : 'Bio'}</label>
                      <textarea className="form-textarea" style={{ minHeight: 80 }} value={form.bio} onChange={e => setForm({ ...form, bio: e.target.value })} />
                    </div>
                    <div style={{ display: 'flex', gap: 10, justifyContent: 'flex-end' }}>
                      <button className="freset" onClick={() => setEditing(false)}>{lang === 'ar' ? 'إلغاء' : 'Cancel'}</button>
                      <button className="fbtn" onClick={handleSave}>💾 {lang === 'ar' ? 'حفظ التغييرات' : 'Save Changes'}</button>
                    </div>
                  </>
                ) : (
                  <>
                    {[
                      [lang === 'ar' ? 'الاسم الكامل' : 'Full Name', form.name],
                      [lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address', user.email],
                      [lang === 'ar' ? 'رقم الهاتف' : 'Phone Number', form.phone],
                      [lang === 'ar' ? 'المدينة' : 'City', form.city],
                      [lang === 'ar' ? 'النبذة الشخصية' : 'Bio', form.bio]
                    ].map(([l, v]) => (
                      <div className="profile-info-row" key={l}>
                        <span className="profile-info-label">{l}</span>
                        <span className="profile-info-val" style={{ fontSize: 13, maxWidth: 220, textAlign: lang === 'ar' ? 'left' : 'right', wordBreak: 'break-word' }}>{v}</span>
                      </div>
                    ))}
                    <button className="fbtn" style={{ marginTop: 20, width: 'auto', padding: '9px 24px' }} onClick={() => setEditing(true)}>
                      ✏️ {lang === 'ar' ? 'تعديل البيانات' : 'Edit Information'}
                    </button>
                  </>
                )}
              </div>
            )}

            {tab === 'activity' && (
              <div>
                <div className="profile-card">
                  <div className="profile-card-title">{lang === 'ar' ? 'النشاط الأخير' : 'Recent Activity'}</div>
                  {[
                    ['🔍', lang === 'ar' ? 'بحث عن شقق في الزمالك' : 'Searched for apartments in Zamalek', lang === 'ar' ? 'منذ ساعتين' : '2 hours ago'],
                    ['❤️', lang === 'ar' ? 'أضاف فيلا بالساحل الشمالي للمفضلة' : 'Added North Coast villa to favorites', lang === 'ar' ? 'منذ يوم' : '1 day ago'],
                    ['📋', lang === 'ar' ? 'أرسل استفساراً عن دوبلكس الشيخ زايد' : 'Sent inquiry for Sheikh Zayed duplex', lang === 'ar' ? 'منذ 3 أيام' : '3 days ago'],
                    ['👁', lang === 'ar' ? 'زار صفحة توين هاوس التجمع الخامس' : 'Visited 5th Settlement twin house page', lang === 'ar' ? 'منذ أسبوع' : '1 week ago'],
                  ].map(([ic, l, t]) => (
                    <div key={l} style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '12px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <div style={{ width: 36, height: 36, borderRadius: 50, background: 'rgba(200,169,81,0.08)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16, flexShrink: 0 }}>{ic}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 3 }}>{l}</div>
                        <div style={{ fontSize: 11, color: 'var(--muted)' }}>{t}</div>
                      </div>
                    </div>
                  ))}
                </div>
                {favProps.length > 0 && (
                  <div className="profile-card">
                    <div className="profile-card-title" style={{ display: 'flex', justifyContent: 'space-between' }}>
                      {lang === 'ar' ? 'آخر المحفوظات' : 'Recent Favorites'}
                      <button onClick={() => setPage('favorites')} style={{ background: 'none', border: 'none', color: 'var(--gold)', fontSize: 12, cursor: 'pointer', fontWeight: 700 }}>
                        {lang === 'ar' ? 'عرض الكل ←' : 'View All →'}
                      </button>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {favProps.slice(0, 3).map(p => (
                        <div key={p.id} style={{ display: 'flex', gap: 12, alignItems: 'center', padding: '8px 0', borderBottom: '1px solid rgba(255,255,255,0.03)', cursor: 'pointer' }}
                          onClick={() => { setPage('detail'); }}>
                          <img src={p.image} alt="" style={{ width: 52, height: 52, borderRadius: 6, objectFit: 'cover', flexShrink: 0 }} referrerPolicy="no-referrer" />
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</div>
                            <div style={{ fontSize: 12, color: 'var(--muted)' }}>📍 {translateTerm(p.location, lang)}</div>
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--gold)', whiteSpace: 'nowrap' }}>{p.price.toLocaleString(locale)} {currency}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {tab === 'security' && (
              <div className="profile-card">
                <div className="profile-card-title">{lang === 'ar' ? 'الأمان والخصوصية' : 'Security & Privacy'}</div>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'كلمة المرور الحالية' : 'Current Password'}</label>
                  <input className="form-input" type="password" placeholder="••••••••" dir="ltr" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">{lang === 'ar' ? 'كلمة المرور الجديدة' : 'New Password'}</label>
                    <input className="form-input" type="password" placeholder="••••••••" dir="ltr" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">{lang === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password'}</label>
                    <input className="form-input" type="password" placeholder="••••••••" dir="ltr" />
                  </div>
                </div>
                <button className="fbtn" style={{ width: 'auto', padding: '9px 24px' }} onClick={() => showToast(lang === 'ar' ? 'تم تغيير كلمة المرور!' : 'Password changed!')}>🔒 {lang === 'ar' ? 'تغيير كلمة المرور' : 'Change Password'}</button>
                <div style={{ marginTop: 28, padding: '20px 0', borderTop: '1px solid var(--border)' }}>
                  <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 14 }}>{lang === 'ar' ? 'إعدادات الإشعارات' : 'Notification Settings'}</div>
                  {[
                    [lang === 'ar' ? 'إشعارات البريد الإلكتروني' : 'Email Notifications', 'email-notif'],
                    [lang === 'ar' ? 'إشعارات SMS' : 'SMS Notifications', 'sms-notif'],
                    [lang === 'ar' ? 'النشرة البريدية الأسبوعية' : 'Weekly Newsletter', 'newsletter']
                  ].map(([l, id]) => (
                    <div key={id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.03)' }}>
                      <span style={{ fontSize: 13 }}>{l}</span>
                      <label style={{ position: 'relative', width: 40, height: 22, display: 'inline-block' }}>
                        <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
                        <span style={{ position: 'absolute', cursor: 'pointer', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--gold)', borderRadius: 11, transition: '.3s' }} />
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
