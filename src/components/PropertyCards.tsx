import React from 'react';
import { Property, Language } from '../types';
import { t, translateTerm } from '../translations';

interface PropertyCardProps {
  p: Property;
  onClick: (p: Property) => void;
  favorites?: number[];
  onToggleFav?: (id: number) => void;
  lang: Language;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ p, onClick, favorites, onToggleFav, lang }) => {
  const isFav = favorites?.includes(p.id);
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  return (
    <div className="prop-card" onClick={() => onClick(p)}>
      <div className="prop-card-img">
        <img src={p.image} alt={p.title} loading="lazy" referrerPolicy="no-referrer" />
        <span className={`prop-badge ${p.status === 'للبيع' ? 'badge-sell' : 'badge-rent'}`}>
          {translateTerm(p.status, lang)}
        </span>
        {p.featured && <span className="prop-featured">⭐ {t('prop.featured', lang)}</span>}
        {onToggleFav && (
          <button
            className={`prop-fav-btn ${isFav ? 'active' : ''}`}
            onClick={e => { e.stopPropagation(); onToggleFav(p.id); }}
            title={isFav ? (lang === 'ar' ? 'إزالة من المفضلة' : 'Remove from favorites') : (lang === 'ar' ? 'إضافة للمفضلة' : 'Add to favorites')}
          >
            {isFav ? '❤️' : '🤍'}
          </button>
        )}
      </div>
      <div className="prop-card-body">
        <div className="prop-card-type">{translateTerm(p.type, lang)}</div>
        <div className="prop-card-title">{lang === 'ar' ? p.title : (p.title_en || p.title)}</div>
        <div className="prop-card-loc">📍 {translateTerm(p.location, lang)}</div>
        <div className="prop-card-price">
          {p.price.toLocaleString(locale)} {currency}
          {p.status === 'للإيجار' && <small> / {lang === 'ar' ? 'شهرياً' : 'monthly'}</small>}
        </div>
        <div className="prop-card-meta">
          {p.beds > 0 && <span className="prop-meta-item">🛏 {p.beds} {t('prop.beds', lang)}</span>}
          {p.baths > 0 && <span className="prop-meta-item">🚿 {p.baths} {t('prop.baths', lang)}</span>}
          <span className="prop-meta-item">📐 {p.area} {t('prop.area', lang)}</span>
          {p.furnished && <span className="prop-meta-item">🛋 {lang === 'ar' ? 'مفروشة' : 'Furnished'}</span>}
        </div>
      </div>
    </div>
  );
}

export const PropertyListCard: React.FC<PropertyCardProps> = ({ p, onClick, favorites, onToggleFav, lang }) => {
  const isFav = favorites?.includes(p.id);
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  return (
    <div className="prop-list-card" onClick={() => onClick(p)}>
      <div className="prop-list-img">
        <img src={p.image} alt={p.title} referrerPolicy="no-referrer" />
        <span className={`prop-badge ${p.status === 'للبيع' ? 'badge-sell' : 'badge-rent'}`} style={{ top: 10, right: 10 }}>
          {translateTerm(p.status, lang)}
        </span>
      </div>
      <div className="prop-list-body">
        <div className="prop-list-top">
          <div>
            <div style={{ fontSize: 10, color: 'var(--gold)', letterSpacing: 2, textTransform: 'uppercase', marginBottom: 6 }}>{translateTerm(p.type, lang)}</div>
            <div style={{ fontSize: 17, fontWeight: 700, marginBottom: 5 }}>{lang === 'ar' ? p.title : (p.title_en || p.title)}</div>
            <div style={{ fontSize: 13, color: 'var(--muted)' }}>📍 {translateTerm(p.location, lang)}</div>
          </div>
          <div style={{ textAlign: lang === 'ar' ? 'left' : 'right', flexShrink: 0 }}>
            <div className="prop-list-price">{p.price.toLocaleString(locale)} <span style={{ fontSize: 13, color: 'var(--muted)', fontWeight: 400 }}>{currency}</span></div>
            {p.status === 'للإيجار' && <div style={{ fontSize: 11, color: 'var(--muted)', textAlign: lang === 'ar' ? 'left' : 'right' }}>{lang === 'ar' ? 'شهرياً' : 'monthly'}</div>}
          </div>
        </div>
        <div className="prop-list-meta">
          {p.beds > 0 && <span className="prop-meta-item">🛏 {p.beds} {t('prop.beds', lang)}</span>}
          {p.baths > 0 && <span className="prop-meta-item">🚿 {p.baths} {t('prop.baths', lang)}</span>}
          <span className="prop-meta-item">📐 {p.area} {t('prop.area', lang)}</span>
          {p.furnished && <span className="prop-meta-item">🛋 {lang === 'ar' ? 'مفروشة' : 'Furnished'}</span>}
          {onToggleFav && (
            <button
              style={{ [lang === 'ar' ? 'marginRight' : 'marginLeft']: 'auto', background: 'none', border: 'none', fontSize: 16, cursor: 'pointer', color: isFav ? 'var(--gold)' : 'var(--muted)', transition: 'var(--trans)' }}
              onClick={e => { e.stopPropagation(); onToggleFav(p.id); }}
            >
              {isFav ? '❤️' : '🤍'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
