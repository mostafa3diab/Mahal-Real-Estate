import { useState } from 'react';
import { User, Page, Language } from '../types';
import { MOCK_PROPERTIES, OWNERS, PROPERTY_TYPES } from '../constants';
import { Pill } from './Common';
import { translateTerm } from '../translations';

interface AdminDashboardProps {
  user: User | null;
  setPage: (page: Page) => void;
  lang: Language;
}

export function AdminDashboard({ user, setPage, lang }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState('overview');
  const [expandedOwner, setExpandedOwner] = useState<string | null>(null);

  const byOwner = OWNERS.map(o => ({ ...o, props: MOCK_PROPERTIES.filter(p => p.ownerEmail === o.email) }));
  const sold = MOCK_PROPERTIES.filter(p => p.status === 'للبيع').length;
  const rented = MOCK_PROPERTIES.filter(p => p.status === 'للإيجار').length;
  const total = MOCK_PROPERTIES.length;

  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  const navItems = [
    { key: 'overview', icon: '📊', label: lang === 'ar' ? 'لوحة التحكم' : 'Dashboard' },
    { key: 'all-props', icon: '🏘️', label: lang === 'ar' ? 'جميع العقارات' : 'All Properties' },
    { key: 'owners', icon: '👥', label: lang === 'ar' ? 'الملاك والمستخدمون' : 'Owners & Users' },
    { key: 'analytics', icon: '📈', label: lang === 'ar' ? 'التحليلات' : 'Analytics' },
    { key: 'settings', icon: '⚙️', label: lang === 'ar' ? 'إعدادات النظام' : 'System Settings' },
  ];

  return (
    <div className="page">
      <div className="dash-layout">
        <div className="dash-sidebar">
          <div className="dash-sidebar-header">
            <div className="dash-sidebar-user">
              <div className="dash-sidebar-av" style={{ background: 'var(--red)' }}>{user?.name[0] || 'A'}</div>
              <div>
                <div className="dash-sidebar-name">{user?.name || (lang === 'ar' ? 'المدير' : 'Admin')}</div>
                <div className="dash-sidebar-role">{lang === 'ar' ? 'مدير النظام 🔐' : 'System Admin 🔐'}</div>
              </div>
            </div>
          </div>
          <div className="dash-nav-section">
            <div className="dash-nav-section-label">{lang === 'ar' ? 'إدارة النظام' : 'System Management'}</div>
            {navItems.map(item => (
              <button key={item.key} className={`dash-nav-item ${activeTab === item.key ? 'active' : ''}`} onClick={() => setActiveTab(item.key)}>
                <span>{item.icon}</span> {item.label}
              </button>
            ))}
          </div>
          <div className="dash-nav-section">
            <button className="dash-nav-item" onClick={() => setPage('profile')}><span>👤</span> {lang === 'ar' ? 'ملفي الشخصي' : 'My Profile'}</button>
            <button className="dash-nav-item" onClick={() => setPage('home')}><span>🏠</span> {lang === 'ar' ? 'الصفحة الرئيسية' : 'Home Page'}</button>
          </div>
        </div>

        <div className="dash-main">
          {activeTab === 'overview' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div>
                  <div className="dash-title">{lang === 'ar' ? 'لوحة تحكم المدير 🔐' : 'Admin Dashboard 🔐'}</div>
                  <div className="dash-subtitle">{lang === 'ar' ? 'نظرة شاملة على المنصة' : 'Comprehensive overview of the platform'}</div>
                </div>
              </div>
              <div className="stats-grid">
                {[
                  { label: lang === 'ar' ? 'إجمالي المستخدمين' : 'Total Users', val: '1,240', change: lang === 'ar' ? '↑ +32 هذا الشهر' : '↑ +32 this month' },
                  { label: lang === 'ar' ? 'إجمالي العقارات' : 'Total Properties', val: total, change: lang === 'ar' ? '↑ +7 هذا الأسبوع' : '↑ +7 this week' },
                  { label: lang === 'ar' ? 'للبيع' : 'For Sale', val: sold },
                  { label: lang === 'ar' ? 'للإيجار' : 'For Rent', val: rented },
                  { label: lang === 'ar' ? 'الملاك المسجلون' : 'Registered Owners', val: OWNERS.length },
                  { label: lang === 'ar' ? `الإيرادات (${currency})` : `Revenue (${currency})`, val: '2.4M', change: '↑ +11%' },
                ].map((s, i) => (
                  <div className="stat-card" key={i}>
                    <div className="stat-label">{s.label}</div>
                    <div className="stat-val">{s.val}</div>
                    {s.change && <div className="stat-change">{s.change}</div>}
                  </div>
                ))}
              </div>
              <div className="analytics-row">
                <div className="analytics-card">
                  <div className="analytics-title">{lang === 'ar' ? 'توزيع العقارات حسب الحالة' : 'Properties by Status'}</div>
                  <div className="donut-wrap">
                    <svg width="110" height="110" viewBox="0 0 110 110">
                      {(() => {
                        const circ = 2 * Math.PI * 40;
                        const segs = [{ v: sold, c: '#C8A951' }, { v: rented, c: '#5ab3ff' }];
                        let off = 0;
                        return segs.map((s, i) => { const pct = s.v / total; const el = <circle key={i} cx="55" cy="55" r="40" fill="none" stroke={s.c} strokeWidth="18" strokeDasharray={`${pct * circ} ${circ}`} strokeDashoffset={-off * circ} transform="rotate(-90,55,55)" strokeLinecap="round" style={{ opacity: .85 }} />; off += pct; return el; });
                      })()}
                      <circle cx="55" cy="55" r="28" fill="var(--onyx3)" />
                      <text x="55" y="50" textAnchor="middle" fill="var(--gold)" fontSize="16" fontWeight="bold">{total}</text>
                      <text x="55" y="65" textAnchor="middle" fill="var(--muted)" fontSize="9">{lang === 'ar' ? 'إجمالي' : 'Total'}</text>
                    </svg>
                    <div className="donut-legend">
                      {[[lang === 'ar' ? 'للبيع' : 'For Sale', '#C8A951', sold], [lang === 'ar' ? 'للإيجار' : 'For Rent', '#5ab3ff', rented]].map(([l, c, v]) => (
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
                  <div className="analytics-title">{lang === 'ar' ? 'توزيع العقارات حسب النوع' : 'Properties by Type'}</div>
                  {PROPERTY_TYPES.filter(t_type => t_type !== 'الكل' && t_type !== 'All').map(t_type => {
                    const count = MOCK_PROPERTIES.filter(p => p.type === t_type).length;
                    const colors: Record<string, string> = { 'شقة': '#C8A951', 'فيلا': '#5ab3ff', 'دوبلكس': '#2ecc71', 'توين هاوس': '#e74c3c', 'تجاري': '#9b59b6', 'أرض': '#f39c12' };
                    if (!count) return null;
                    return (
                      <div className="bar-row" key={t_type}>
                        <span className="bar-label">{translateTerm(t_type, lang)}</span>
                        <div className="bar-track"><div className="bar-fill" style={{ width: `${Math.round(count / total * 100)}%`, background: colors[t_type] || 'var(--gold)' }} /></div>
                        <span className="bar-val" style={{ color: colors[t_type] }}>{count}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div className="dash-section">
                <div className="dash-section-header">
                  <div className="dash-section-title">{lang === 'ar' ? 'آخر العقارات المضافة' : 'Recently Added Properties'}</div>
                  <button className="fbtn" style={{ padding: '6px 16px', fontSize: 12 }} onClick={() => setActiveTab('all-props')}>{lang === 'ar' ? 'عرض الكل' : 'View All'}</button>
                </div>
                <div className="dash-table-wrap">
                  <table className="dash-table">
                    <thead><tr><th>{lang === 'ar' ? 'العقار' : 'Property'}</th><th>{lang === 'ar' ? 'المالك' : 'Owner'}</th><th>{lang === 'ar' ? 'النوع' : 'Type'}</th><th>{lang === 'ar' ? 'السعر' : 'Price'}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th></tr></thead>
                    <tbody>
                      {MOCK_PROPERTIES.slice(0, 6).map(p => (
                        <tr key={p.id}>
                          <td style={{ fontWeight: 600 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</td>
                          <td style={{ color: 'var(--muted)' }}>{p.ownerName}</td>
                          <td style={{ color: 'var(--muted)' }}>{translateTerm(p.type, lang)}</td>
                          <td style={{ color: 'var(--gold)', fontWeight: 700 }}>{p.price.toLocaleString(locale)}</td>
                          <td><Pill variant={p.status === 'للبيع' ? 'green' : 'blue'}>{translateTerm(p.status, lang)}</Pill></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'all-props' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div><div className="dash-title">{lang === 'ar' ? 'جميع العقارات' : 'All Properties'}</div><div className="dash-subtitle">{total} {lang === 'ar' ? 'عقار على المنصة' : 'properties on platform'}</div></div>
              </div>
              <div className="dash-table-wrap">
                <table className="dash-table">
                  <thead><tr><th>#</th><th>{lang === 'ar' ? 'العنوان' : 'Title'}</th><th>{lang === 'ar' ? 'المالك' : 'Owner'}</th><th>{lang === 'ar' ? 'النوع' : 'Type'}</th><th>{lang === 'ar' ? `السعر (${currency})` : `Price (${currency})`}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th><th>{lang === 'ar' ? 'مميز' : 'Featured'}</th></tr></thead>
                  <tbody>
                    {MOCK_PROPERTIES.map(p => (
                      <tr key={p.id}>
                        <td style={{ color: 'var(--muted)' }}>{p.id}</td>
                        <td style={{ fontWeight: 600 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</td>
                        <td>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'var(--gold)', color: 'var(--onyx)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800 }}>{p.ownerName[0]}</div>
                            <span style={{ fontSize: 12, color: 'var(--muted)' }}>{p.ownerName}</span>
                          </div>
                        </td>
                        <td style={{ color: 'var(--muted)' }}>{translateTerm(p.type, lang)}</td>
                        <td style={{ color: 'var(--gold)', fontWeight: 700 }}>{p.price.toLocaleString(locale)}</td>
                        <td><Pill variant={p.status === 'للبيع' ? 'green' : 'blue'}>{translateTerm(p.status, lang)}</Pill></td>
                        <td>{p.featured ? <Pill variant="gold">⭐ {lang === 'ar' ? 'مميز' : 'Featured'}</Pill> : <span style={{ color: 'var(--muted)' }}>—</span>}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'owners' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-top-bar">
                <div><div className="dash-title">{lang === 'ar' ? 'الملاك والمستخدمون' : 'Owners & Users'}</div><div className="dash-subtitle">{lang === 'ar' ? 'العقارات مجمّعة حسب المالك' : 'Properties grouped by owner'}</div></div>
              </div>
              <div className="stats-grid" style={{ marginBottom: 28 }}>
                {[
                  [lang === 'ar' ? 'إجمالي المستخدمين' : 'Total Users', '1,240'], 
                  [lang === 'ar' ? 'الملاك المسجلون' : 'Registered Owners', OWNERS.length], 
                  [lang === 'ar' ? 'المشترون' : 'Buyers', '1,237'], 
                  [lang === 'ar' ? 'نشطون هذا الشهر' : 'Active this month', '89']
                ].map(([l, v]) => (
                  <div className="stat-card" key={l}><div className="stat-label">{l}</div><div className="stat-val">{v}</div></div>
                ))}
              </div>
              {byOwner.map(o => (
                <div className="owner-group" key={o.email}>
                  <div className="owner-group-header" onClick={() => setExpandedOwner(expandedOwner === o.email ? null : o.email)}>
                    <div className="owner-group-av">{o.avatar}</div>
                    <div>
                      <div className="owner-group-name">{o.name}</div>
                      <div className="owner-group-email">{o.email} · {o.phone}</div>
                    </div>
                    <div className="owner-group-count">{o.props.length} {lang === 'ar' ? 'عقار' : 'properties'}</div>
                    <span style={{ fontSize: 11, color: 'var(--muted)' }}>{lang === 'ar' ? 'عضو منذ' : 'Member since'} {o.joined}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted)', [lang === 'ar' ? 'marginRight' : 'marginLeft']: 8 }}>{expandedOwner === o.email ? '▲' : '▼'}</span>
                  </div>
                  {expandedOwner === o.email && (
                    <table className="dash-table" style={{ animation: 'fadeUp .25s both' }}>
                      <thead><tr><th>{lang === 'ar' ? 'العقار' : 'Property'}</th><th>{lang === 'ar' ? 'النوع' : 'Type'}</th><th>{lang === 'ar' ? 'الموقع' : 'Location'}</th><th>{lang === 'ar' ? 'السعر' : 'Price'}</th><th>{lang === 'ar' ? 'الحالة' : 'Status'}</th></tr></thead>
                      <tbody>
                        {o.props.map(p => (
                          <tr key={p.id}>
                            <td style={{ fontWeight: 600 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</td>
                            <td style={{ color: 'var(--muted)' }}>{translateTerm(p.type, lang)}</td>
                            <td style={{ color: 'var(--muted)' }}>{translateTerm(p.location, lang)}</td>
                            <td style={{ color: 'var(--gold)', fontWeight: 700 }}>{p.price.toLocaleString(locale)} {currency}</td>
                            <td><Pill variant={p.status === 'للبيع' ? 'green' : 'blue'}>{translateTerm(p.status, lang)}</Pill></td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div style={{ animation: 'fadeUp .4s both' }}>
              <div className="dash-title" style={{ marginBottom: 8 }}>{lang === 'ar' ? 'التحليلات' : 'Analytics'}</div>
              <div className="dash-subtitle" style={{ marginBottom: 32 }}>{lang === 'ar' ? 'إحصائيات شاملة لأداء المنصة' : 'Comprehensive platform performance stats'}</div>
              <div className="analytics-row">
                <div className="analytics-card">
                  <div className="analytics-title">{lang === 'ar' ? 'ملخص الوحدات' : 'Units Summary'}</div>
                  {[
                    [lang === 'ar' ? 'وحدات متاحة للبيع' : 'Units for Sale', sold, '#C8A951'], 
                    [lang === 'ar' ? 'وحدات للإيجار' : 'Units for Rent', rented, '#5ab3ff'], 
                    [lang === 'ar' ? 'صفقات مكتملة هذا الشهر' : 'Deals completed this month', 14, '#2ecc71'], 
                    [lang === 'ar' ? 'عقارات قيد التفاوض' : 'Properties under negotiation', 7, '#e67e22']
                  ].map(([l, v, c]) => (
                    <div key={l as string} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                      <span style={{ fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}>
                        <span style={{ width: 10, height: 10, borderRadius: '50%', background: c as string, display: 'inline-block' }} />{l as string}
                      </span>
                      <span style={{ fontWeight: 800, color: c as string }}>{v as number}</span>
                    </div>
                  ))}
                </div>
                <div className="analytics-card">
                  <div className="analytics-title">{lang === 'ar' ? 'الطلبات الشهرية' : 'Monthly Requests'}</div>
                  {[
                    [lang === 'ar' ? 'يناير' : 'January', 42], 
                    [lang === 'ar' ? 'فبراير' : 'February', 58], 
                    [lang === 'ar' ? 'مارس' : 'March', 73], 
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
          )}
        </div>
      </div>
    </div>
  );
}
