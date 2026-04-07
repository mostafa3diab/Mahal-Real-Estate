import { useState } from 'react';
import { User, Page, Property, Language } from '../types';
import { MOCK_PROPERTIES } from '../constants';
import { Pill } from './Common';
import { PropertyCard } from './PropertyCards';
import { translateTerm } from '../translations';

interface OwnerDashboardProps {
  user: User | null;
  setPage: (page: Page) => void;
  setDetail: (p: Property) => void;
  lang: Language;
}

export function OwnerDashboard({ user, setPage, setDetail, lang }: OwnerDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [myProps, setMyProps] = useState(MOCK_PROPERTIES.filter(p => p.ownerEmail === 'ahmed@owner.com'));
  const [newProp, setNewProp] = useState({ title: '', type: 'شقة', status: 'للبيع', price: '', area: '', location: '', beds: '', baths: '', desc: '' });
  const [addDone, setAddDone] = useState(false);

  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  const handleAdd = () => {
    if (!newProp.title || !newProp.price) return;
    const p: Property = {
      ...newProp,
      id: Date.now(),
      price: Number(newProp.price),
      area: Number(newProp.area),
      beds: Number(newProp.beds),
      baths: Number(newProp.baths),
      featured: false,
      ownerEmail: 'ahmed@owner.com',
      ownerName: user?.name || (lang === 'ar' ? 'مالك' : 'Owner'),
      ownerPhone: '01000000000',
      image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80',
      images: ['https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80'],
      amenities: [],
      floor: null,
      furnished: false
    };
    setMyProps(prev => [p, ...prev]);
    setAddDone(true);
    setTimeout(() => {
      setAddDone(false);
      setActiveTab('my-props');
      setNewProp({ title: '', type: 'شقة', status: 'للبيع', price: '', area: '', location: '', beds: '', baths: '', desc: '' });
    }, 1800);
  };

  const navItems = [
    { key: 'overview', icon: '📊', label: lang === 'ar' ? 'نظرة عامة' : 'Overview' },
    { key: 'my-props', icon: '🏠', label: lang === 'ar' ? 'عقاراتي' : 'My Properties' },
    { key: 'add-prop', icon: '➕', label: lang === 'ar' ? 'إضافة عقار' : 'Add Property' },
    { key: 'requests', icon: '📋', label: lang === 'ar' ? 'الطلبات' : 'Requests' },
    { key: 'messages', icon: '✉️', label: lang === 'ar' ? 'الرسائل' : 'Messages' },
    { key: 'analytics', icon: '📈', label: lang === 'ar' ? 'الإحصائيات' : 'Analytics' },
  ];

  return (
    <div className="page">
      <div className="dash-layout">
        <div className="dash-sidebar">
          <div className="dash-sidebar-header">
            <div className="dash-sidebar-user">
              <div className="dash-sidebar-av">{user?.name?.[0] || 'A'}</div>
              <div>
                <div className="dash-sidebar-name">{user?.name || (lang === 'ar' ? 'مالك العقار' : 'Property Owner')}</div>
                <div className="dash-sidebar-role">{lang === 'ar' ? 'مالك عقارات' : 'Property Owner'}</div>
              </div>
            </div>
          </div>
          <div className="dash-nav-section">
            <div className="dash-nav-section-label">{lang === 'ar' ? 'القائمة الرئيسية' : 'Main Menu'}</div>
            {navItems.map(item => (
              <button key={item.key} className={`dash-nav-item ${activeTab === item.key ? 'active' : ''}`} onClick={() => setActiveTab(item.key)}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </div>
          <div className="dash-nav-section">
            <div className="dash-nav-section-label">{lang === 'ar' ? 'الحساب' : 'Account'}</div>
            <button className="dash-nav-item" onClick={() => setPage('profile')}><span>👤</span> {lang === 'ar' ? 'ملفي الشخصي' : 'My Profile'}</button>
            <button className="dash-nav-item" onClick={() => setPage('home')}><span>🏠</span> {lang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page'}</button>
          </div>
        </div>

        <div className="dash-main">
          {activeTab === 'overview' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div>
                  <div className="dash-title">{lang === 'ar' ? `مرحباً، ${user?.name?.split(' ')[0] || 'مالك'}` : `Welcome, ${user?.name?.split(' ')[0] || 'Owner'}`} 👋</div>
                  <div className="dash-subtitle">{lang === 'ar' ? 'نظرة عامة على عقاراتك ونشاطك الأخير' : 'Overview of your properties and recent activity'}</div>
                </div>
                <button className="fbtn" onClick={() => setActiveTab('add-prop')}>➕ {lang === 'ar' ? 'إضافة عقار' : 'Add Property'}</button>
              </div>
              <div className="stats-grid">
                {[
                  { label: lang === 'ar' ? 'عقاراتي' : 'My Properties', val: myProps.length, change: lang === 'ar' ? '↑ +1 هذا الشهر' : '↑ +1 this month' },
                  { label: lang === 'ar' ? 'إجمالي المشاهدات' : 'Total Views', val: '312', change: '↑ +14%' },
                  { label: lang === 'ar' ? 'طلبات التواصل' : 'Contact Requests', val: '24', change: lang === 'ar' ? '↑ +6 جديدة' : '↑ +6 new' },
                  { label: lang === 'ar' ? `الإيرادات (${currency})` : `Revenue (${currency})`, val: '52K', change: '↑ +9%' },
                ].map((s, i) => (
                  <div className="stat-card" key={i}>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-val">{s.val}</div>
                    <div className="stat-change">{s.change}</div>
                  </div>
                ))}
              </div>
              <div className="dash-section">
                <div className="dash-section-header">
                  <div className="dash-section-title">{lang === 'ar' ? 'عقاراتي الأخيرة' : 'My Recent Properties'}</div>
                  <button className="fbtn" style={{ padding: '6px 16px', fontSize: 12 }} onClick={() => setActiveTab('my-props')}>{lang === 'ar' ? 'عرض الكل' : 'View All'}</button>
                </div>
                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead><tr><th>{lang === 'ar' ? 'العنوان' : 'Title'}</th><th>{lang === 'ar' ? 'النوع' : 'Type'}</th><th>{lang === 'ar' ? 'السعر' : 'Price'}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th><th>{lang === 'ar' ? 'المشاهدات' : 'Views'}</th></tr></thead>
                    <tbody>
                      {myProps.slice(0, 5).map(p => (
                        <tr key={p.id} style={{ cursor: 'pointer' }} onClick={() => { setDetail(p); setPage('detail'); }}>
                          <td style={{ fontWeight: 600 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</td>
                          <td style={{ color: 'var(--muted)' }}>{translateTerm(p.type, lang)}</td>
                          <td style={{ color: 'var(--gold)', fontWeight: 700 }}>{p.price.toLocaleString(locale)} {currency}</td>
                          <td><Pill variant={p.status === 'للبيع' ? 'green' : 'blue'}>{translateTerm(p.status, lang)}</Pill></td>
                          <td style={{ color: 'var(--muted)' }}>{Math.floor(Math.random() * 80) + 20}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'my-props' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div><div className="dash-title">{lang === 'ar' ? 'عقاراتي' : 'My Properties'}</div><div className="dash-subtitle">{myProps.length} {lang === 'ar' ? 'عقار مدرج' : 'listed properties'}</div></div>
                <button className="fbtn" onClick={() => setActiveTab('add-prop')}>➕ {lang === 'ar' ? 'إضافة عقار جديد' : 'Add New Property'}</button>
              </div>
              <div className="props-grid">
                {myProps.map(p => <PropertyCard key={p.id} p={p} lang={lang} onClick={prop => { setDetail(prop); setPage('detail'); }} />)}
              </div>
            </div>
          )}

          {activeTab === 'add-prop' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div><div className="dash-title">{lang === 'ar' ? 'إضافة عقار جديد' : 'Add New Property'}</div><div className="dash-subtitle">{lang === 'ar' ? 'أدرج عقارك واوصل لآلاف المشترين' : 'List your property and reach thousands of buyers'}</div></div>
              </div>
              {addDone ? (
                <div className="auth-success" style={{ background: 'var(--onyx2)', border: '1px solid var(--border)', borderRadius: 8, padding: '60px 40px' }}>
                  <div className="auth-success-icon">🎉</div>
                  <div style={{ fontSize: 22, fontWeight: 800, marginBottom: 8 }}>{lang === 'ar' ? 'تم إضافة العقار!' : 'Property Added!'}</div>
                  <div style={{ color: 'var(--muted)' }}>{lang === 'ar' ? 'عقارك الآن مدرج على المنصة.' : 'Your property is now listed on the platform.'}</div>
                </div>
              ) : (
                <div className="add-prop-form">
                  <div className="form-row">
                    <div className="form-group" style={{ gridColumn: '1/-1' }}>
                      <label className="form-label">{lang === 'ar' ? 'عنوان العقار *' : 'Property Title *'}</label>
                      <input className="form-input" placeholder={lang === 'ar' ? 'مثال: فيلا فاخرة في القاهرة الجديدة' : 'e.g. Luxury Villa in New Cairo'} value={newProp.title} onChange={e => setNewProp({ ...newProp, title: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'نوع العقار' : 'Property Type'}</label>
                      <select className="form-select" value={newProp.type} onChange={e => setNewProp({ ...newProp, type: e.target.value })}>
                        {['شقة', 'فيلا', 'دوبلكس', 'توين هاوس', 'تجاري', 'أرض'].map(t => <option key={t} value={t}>{translateTerm(t, lang)}</option>)}
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'الحالة' : 'Status'}</label>
                      <select className="form-select" value={newProp.status} onChange={e => setNewProp({ ...newProp, status: e.target.value })}>
                        <option value="للبيع">{lang === 'ar' ? 'للبيع' : 'For Sale'}</option>
                        <option value="للإيجار">{lang === 'ar' ? 'للإيجار' : 'For Rent'}</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? `السعر (${currency}) *` : `Price (${currency}) *`}</label>
                      <input className="form-input" type="number" placeholder="0" value={newProp.price} onChange={e => setNewProp({ ...newProp, price: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'المساحة (م²)' : 'Area (m²)'}</label>
                      <input className="form-input" type="number" placeholder="0" value={newProp.area} onChange={e => setNewProp({ ...newProp, area: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'الموقع' : 'Location'}</label>
                      <input className="form-input" placeholder={lang === 'ar' ? 'مثال: القاهرة الجديدة' : 'e.g. New Cairo'} value={newProp.location} onChange={e => setNewProp({ ...newProp, location: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'غرف النوم' : 'Bedrooms'}</label>
                      <input className="form-input" type="number" placeholder="0" value={newProp.beds} onChange={e => setNewProp({ ...newProp, beds: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">{lang === 'ar' ? 'الحمامات' : 'Bathrooms'}</label>
                      <input className="form-input" type="number" placeholder="0" value={newProp.baths} onChange={e => setNewProp({ ...newProp, baths: e.target.value })} />
                    </div>
                    <div className="form-group" style={{ gridColumn: '1/-1' }}>
                      <label className="form-label">{lang === 'ar' ? 'وصف العقار' : 'Property Description'}</label>
                      <textarea className="form-textarea" placeholder={lang === 'ar' ? 'اكتب وصفاً مفصلاً للعقار...' : 'Write a detailed description...'} value={newProp.desc} onChange={e => setNewProp({ ...newProp, desc: e.target.value })} />
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                    <button className="freset" onClick={() => setNewProp({ title: '', type: 'شقة', status: 'للبيع', price: '', area: '', location: '', beds: '', baths: '', desc: '' })}>{lang === 'ar' ? 'مسح' : 'Clear'}</button>
                    <button className="fbtn" onClick={handleAdd} disabled={!newProp.title || !newProp.price} style={{ opacity: (!newProp.title || !newProp.price) ? 0.5 : 1 }}>🚀 {lang === 'ar' ? 'نشر العقار' : 'Publish Property'}</button>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'requests' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-title" style={{ marginBottom: 24 }}>{lang === 'ar' ? 'الطلبات الواردة' : 'Incoming Requests'}</div>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead><tr><th>{lang === 'ar' ? 'الاسم' : 'Name'}</th><th>{lang === 'ar' ? 'الهاتف' : 'Phone'}</th><th>{lang === 'ar' ? 'العقار' : 'Property'}</th><th>{lang === 'ar' ? 'التاريخ' : 'Date'}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th><th>{lang === 'ar' ? 'إجراء' : 'Action'}</th></tr></thead>
                  <tbody>
                    {[
                      [lang === 'ar' ? 'محمود سامي' : 'Mahmoud Sami', '01001111111', lang === 'ar' ? 'شقة مودرن في الزمالك' : 'Modern Apartment in Zamalek', lang === 'ar' ? '1 أبريل 2026' : 'April 1, 2026', lang === 'ar' ? 'جديد' : 'New'],
                      [lang === 'ar' ? 'نادية حسن' : 'Nadia Hassan', '01112222222', lang === 'ar' ? 'فيلا فاخرة بالقاهرة الجديدة' : 'Luxury Villa in New Cairo', lang === 'ar' ? '31 مارس 2026' : 'March 31, 2026', lang === 'ar' ? 'تم الرد' : 'Replied'],
                      [lang === 'ar' ? 'كريم عادل' : 'Karim Adel', '01223333333', lang === 'ar' ? 'دوبلكس بالشيخ زايد' : 'Duplex in Sheikh Zayed', lang === 'ar' ? '29 مارس 2026' : 'March 29, 2026', lang === 'ar' ? 'قيد المراجعة' : 'Under Review']
                    ].map(([n, ph, pr, d, st], i) => (
                      <tr key={i}>
                        <td style={{ fontWeight: 600 }}>{n}</td>
                        <td style={{ color: 'var(--muted)', direction: 'ltr', textAlign: lang === 'ar' ? 'right' : 'left' }}>{ph}</td>
                        <td>{pr}</td>
                        <td style={{ color: 'var(--muted)' }}>{d}</td>
                        <td><Pill variant={st === 'جديد' || st === 'New' ? 'gold' : st === 'تم الرد' || st === 'Replied' ? 'green' : 'grey'}>{st}</Pill></td>
                        <td><button style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', padding: '4px 12px', borderRadius: 'var(--r)', fontSize: 11, cursor: 'pointer' }}>{lang === 'ar' ? 'رد' : 'Reply'}</button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'messages' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-title" style={{ marginBottom: 24 }}>{lang === 'ar' ? 'الرسائل' : 'Messages'}</div>
              <div className="empty"><div className="empty-icon">✉️</div><div className="empty-title">{lang === 'ar' ? 'لا توجد رسائل بعد' : 'No messages yet'}</div><div className="empty-text">{lang === 'ar' ? 'ستظهر هنا رسائل المهتمين بعقاراتك' : 'Messages from people interested in your properties will appear here'}</div></div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-title" style={{ marginBottom: 8 }}>{lang === 'ar' ? 'إحصائياتي' : 'My Statistics'}</div>
              <div className="dash-subtitle" style={{ marginBottom: 28 }}>{lang === 'ar' ? 'أداء عقاراتك خلال الأشهر الماضية' : 'Performance of your properties over the past months'}</div>
              <div className="analytics-row">
                <div className="analytics-card">
                  <div className="analytics-title">{lang === 'ar' ? 'توزيع عقاراتي' : 'My Properties Distribution'}</div>
                  <div className="donut-wrap">
                    <svg width="110" height="110" viewBox="0 0 110 110">
                      {(() => {
                        const total = myProps.length || 1;
                        const sold = myProps.filter(p => p.status === 'للبيع').length;
                        const rent = myProps.filter(p => p.status === 'للإيجار').length;
                        const circ = 2 * Math.PI * 40;
                        const segs = [{ v: sold, c: '#C8A951' }, { v: rent, c: '#5ab3ff' }];
                        let off = 0;
                        return segs.map((s, i) => {
                          const pct = s.v / total;
                          const el = <circle key={i} cx="55" cy="55" r="40" fill="none" stroke={s.c} strokeWidth="18" strokeDasharray={`${pct * circ} ${circ}`} strokeDashoffset={-off * circ} transform="rotate(-90,55,55)" strokeLinecap="round" style={{ opacity: .85 }} />;
                          off += pct; return el;
                        });
                      })()}
                      <circle cx="55" cy="55" r="28" fill="var(--onyx3)" />
                      <text x="55" y="50" textAnchor="middle" fill="var(--gold)" fontSize="16" fontWeight="bold">{myProps.length}</text>
                      <text x="55" y="65" textAnchor="middle" fill="var(--muted)" fontSize="9">{lang === 'ar' ? 'عقار' : 'Property'}</text>
                    </svg>
                    <div className="donut-legend">
                      {[
                        [lang === 'ar' ? 'للبيع' : 'For Sale', '#C8A951', myProps.filter(p => p.status === 'للبيع').length],
                        [lang === 'ar' ? 'للإيجار' : 'For Rent', '#5ab3ff', myProps.filter(p => p.status === 'للإيجار').length]
                      ].map(([l, c, v]) => (
                        <div className="donut-legend-item" key={l as string}>
                          <div className="donut-dot" style={{ background: c as string }} />
                          <span className="donut-legend-label">{l as string}</span>
                          <span className="donut-legend-val" style={{ color: c as string }}>{v as number}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="analytics-card">
                  <div className="analytics-title">{lang === 'ar' ? 'المشاهدات الشهرية' : 'Monthly Views'}</div>
                  <div>
                    {[
                      [lang === 'ar' ? 'يناير' : 'January', 65], 
                      [lang === 'ar' ? 'فبراير' : 'February', 88], 
                      [lang === 'ar' ? 'مارس' : 'March', 72], 
                      [lang === 'ar' ? 'أبريل' : 'April', 31]
                    ].map(([m, v]) => (
                      <div className="bar-row" key={m as string}>
                        <span className="bar-label">{m as string}</span>
                        <div className="bar-track"><div className="bar-fill" style={{ width: `${v}%`, background: 'var(--gold)' }} /></div>
                        <span className="bar-val" style={{ color: 'var(--gold)' }}>{v as number}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
