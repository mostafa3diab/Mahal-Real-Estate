import { useState } from 'react';
import { Property, Page, Language } from '../types';
import { MOCK_PROPERTIES, PROPERTY_TYPES, STATUS_OPTIONS } from '../constants';
import { PropertyCard, PropertyListCard } from './PropertyCards';
import { t, translateTerm } from '../translations';

interface PropertiesPageProps {
  setPage: (page: Page) => void;
  setDetail: (p: Property) => void;
  favorites: number[];
  onToggleFav: (id: number) => void;
  lang: Language;
}

export function PropertiesPage({ setPage, setDetail, favorites, onToggleFav, lang }: PropertiesPageProps) {
  const [search, setSearch] = useState('');
  const [type, setType] = useState('الكل');
  const [status, setStatus] = useState('الكل');
  const [minP, setMinP] = useState('');
  const [maxP, setMaxP] = useState('');
  const [sort, setSort] = useState('default');
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const filtered = MOCK_PROPERTIES
    .filter(p => {
      const ms = !search || p.title.includes(search) || (p.title_en?.toLowerCase().includes(search.toLowerCase())) || p.location.includes(search) || p.type.includes(search);
      const mt = type === 'الكل' || p.type === type;
      const mst = status === 'الكل' || p.status === status;
      const mn = !minP || p.price >= Number(minP);
      const mx = !maxP || p.price <= Number(maxP);
      return ms && mt && mst && mn && mx;
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return a.price - b.price;
      if (sort === 'price-desc') return b.price - a.price;
      if (sort === 'area') return b.area - a.area;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });

  const reset = () => {
    setSearch('');
    setType('الكل');
    setStatus('الكل');
    setMinP('');
    setMaxP('');
    setSort('default');
  };

  const openDetail = (prop: Property) => {
    setDetail(prop);
    setPage('detail');
  };

  return (
    <div className="page">
      <div className="section">
        <div className="eyebrow">{lang === 'ar' ? 'استعراض العقارات' : 'Browse Properties'}</div>
        <h2 className="section-h">{lang === 'ar' ? <>جميع <em>العقارات</em></> : <>All <em>Properties</em></>}</h2>

        <div className="filter-bar">
          <div className="filter-row">
            <div className="fgroup fgroup-wide">
              <label className="flabel">{lang === 'ar' ? 'بحث نصي' : 'Text Search'}</label>
              <input
                className="finput"
                placeholder={lang === 'ar' ? 'اسم العقار، الموقع، النوع...' : 'Property name, location, type...'}
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="fgroup">
              <label className="flabel">{t('filter.type', lang)}</label>
              <select className="fselect" value={type} onChange={e => setType(e.target.value)}>
                {PROPERTY_TYPES.map(t => <option key={t} value={t}>{translateTerm(t, lang)}</option>)}
              </select>
            </div>
            <div className="fgroup">
              <label className="flabel">{t('filter.status', lang)}</label>
              <select className="fselect" value={status} onChange={e => setStatus(e.target.value)}>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{translateTerm(s, lang)}</option>)}
              </select>
            </div>
            <div className="fgroup fgroup-wide">
              <label className="flabel">{t('filter.price', lang)} ({lang === 'ar' ? 'ج.م' : 'EGP'})</label>
              <div className="fprice-row">
                <input
                  className="finput"
                  placeholder={lang === 'ar' ? 'من' : 'From'}
                  type="number"
                  value={minP}
                  onChange={e => setMinP(e.target.value)}
                />
                <span className="fprice-sep">—</span>
                <input
                  className="finput"
                  placeholder={lang === 'ar' ? 'إلى' : 'To'}
                  type="number"
                  value={maxP}
                  onChange={e => setMaxP(e.target.value)}
                />
              </div>
            </div>
            <div className="fgroup">
              <label className="flabel">{lang === 'ar' ? 'ترتيب حسب' : 'Sort By'}</label>
              <select className="fselect" value={sort} onChange={e => setSort(e.target.value)}>
                <option value="default">{lang === 'ar' ? 'الأكثر تميزاً' : 'Most Featured'}</option>
                <option value="price-asc">{lang === 'ar' ? 'السعر: الأقل أولاً' : 'Price: Low to High'}</option>
                <option value="price-desc">{lang === 'ar' ? 'السعر: الأعلى أولاً' : 'Price: High to Low'}</option>
                <option value="area">{lang === 'ar' ? 'المساحة: الأكبر أولاً' : 'Area: Large to Small'}</option>
              </select>
            </div>
            <button className="freset" onClick={reset}>↺ {lang === 'ar' ? 'إعادة تعيين' : 'Reset'}</button>
          </div>
        </div>

        <div className="results-bar">
          <span className="results-count">
            {lang === 'ar' ? <>تم العثور على <strong>{filtered.length}</strong> عقار</> : <>Found <strong>{filtered.length}</strong> properties</>}
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: 12, color: 'var(--muted)' }}>
              {lang === 'ar' ? <>إجمالي {MOCK_PROPERTIES.length} عقار</> : <>Total {MOCK_PROPERTIES.length} properties</>}
            </span>
            <div className="view-toggle">
              <button className={`vtbtn ${view === 'grid' ? 'active' : ''}`} onClick={() => setView('grid')}>⊞</button>
              <button className={`vtbtn ${view === 'list' ? 'active' : ''}`} onClick={() => setView('list')}>☰</button>
            </div>
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="empty">
            <div className="empty-icon">🏚️</div>
            <div className="empty-title">{t('common.no_results', lang)}</div>
            <p className="empty-text">
              {lang === 'ar' ? 'جرّب تغيير معايير البحث أو ' : 'Try changing search criteria or '}
              <button style={{ color: 'var(--gold)', background: 'none', border: 'none', cursor: 'pointer', fontWeight: 700, fontFamily: 'inherit' }} onClick={reset}>
                {lang === 'ar' ? 'إعادة التعيين' : 'Reset'}
              </button>
            </p>
          </div>
        ) : view === 'grid' ? (
          <div className="props-grid">
            {filtered.map(p => (
              <PropertyCard
                key={p.id}
                p={p}
                onClick={openDetail}
                favorites={favorites}
                onToggleFav={onToggleFav}
                lang={lang}
              />
            ))}
          </div>
        ) : (
          <div className="props-list">
            {filtered.map(p => (
              <PropertyListCard
                key={p.id}
                p={p}
                onClick={openDetail}
                favorites={favorites}
                onToggleFav={onToggleFav}
                lang={lang}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
