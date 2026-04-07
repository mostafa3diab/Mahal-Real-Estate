import { useState } from 'react';
import { Property, Page, Language } from '../types';
import { MOCK_PROPERTIES } from '../constants';
import { PropertyCard } from './PropertyCards';
import { t } from '../translations';

interface HomePageProps {
  setPage: (page: Page) => void;
  setDetail: (p: Property) => void;
  favorites: number[];
  onToggleFav: (id: number) => void;
  lang: Language;
}

export function HomePage({ setPage, setDetail, favorites, onToggleFav, lang }: HomePageProps) {
  const [q, setQ] = useState('');
  const featured = MOCK_PROPERTIES.filter(p => p.featured);
  const recent = MOCK_PROPERTIES.slice(-3).reverse();

  const categories = [
    { icon: '🏠', ar: 'شقق', en: 'Apartments' },
    { icon: '🏡', ar: 'فيلات', en: 'Villas' },
    { icon: '🏗️', ar: 'دوبلكس', en: 'Duplexes' },
    { icon: '🏘️', ar: 'توين هاوس', en: 'Twin Houses' },
    { icon: '🏢', ar: 'تجاري', en: 'Commercial' },
    { icon: '🌿', ar: 'أراضي', en: 'Lands' }
  ];

  const stats = [
    { n: '500+', ar: 'عقار مدرج', en: 'Properties' },
    { n: '200+', ar: 'عميل راضٍ', en: 'Happy Clients' },
    { n: '50+', ar: 'موقع مميز', en: 'Locations' },
    { n: '10+', ar: 'سنوات خبرة', en: 'Years Exp.' }
  ];

  const bandItems = [
    { ic: '🛡️', ar: ['موثوقية تامة', 'جميع العقارات موثقة ومعتمدة'], en: ['Full Trust', 'All properties are verified'] },
    { ic: '🔑', ar: ['خبراء متخصصون', 'فريق من أفضل خبراء العقارات'], en: ['Expert Team', 'Best real estate experts'] },
    { ic: '📞', ar: ['دعم 24/7', 'نحن هنا في كل خطوة معك'], en: ['24/7 Support', 'Always here for you'] },
    { ic: '🏆', ar: ['أفضل الأسعار', 'نضمن أفضل صفقة تناسبك'], en: ['Best Prices', 'Guaranteed best deals'] }
  ];

  return (
    <div className="page">
      <section className="hero">
        <div className="hero-video-bg" />
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-content">
          <div className="hero-eyebrow anim-1">{lang === 'ar' ? 'أرقى منصة عقارية في مصر' : 'Premier Real Estate Platform in Egypt'}</div>
          <h1 className="hero-h1 anim-2">
            {lang === 'ar' ? <>اكتشف <em>عقارك</em><br />المثالي</> : <>Find Your <em>Perfect</em><br />Property</>}
          </h1>
          <p className="hero-p anim-3">{t('hero.subtitle', lang)}</p>
          <div className="hero-search-wrap anim-4">
            <input
              className="hero-search-input"
              placeholder={t('hero.search', lang)}
              value={q}
              onChange={e => setQ(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && setPage('properties')}
            />
            <button className="hero-search-btn" onClick={() => setPage('properties')}>🔍 {t('hero.btn', lang)}</button>
          </div>
          <div className="hero-stats anim-5">
            {stats.map(s => (
              <div key={s.en} style={{ textAlign: 'center' }}>
                <div className="hero-stat-num">{s.n}</div>
                <div className="hero-stat-label">{lang === 'ar' ? s.ar : s.en}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ background: 'var(--onyx2)', borderBottom: '1px solid var(--border)' }}>
        <div style={{ maxWidth: 1320, margin: '0 auto', padding: '32px 40px', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          {categories.map(c => (
            <button
              key={c.en}
              onClick={() => setPage('properties')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '10px 20px',
                border: '1px solid var(--border)',
                borderRadius: 40,
                background: 'none',
                color: 'var(--cream-dk)',
                fontSize: 13,
                transition: 'var(--trans)',
                cursor: 'pointer'
              }}
            >
              {c.icon} {lang === 'ar' ? c.ar : c.en}
            </button>
          ))}
        </div>
      </div>

      <div className="band">
        <div className="band-inner">
          {bandItems.map(item => (
            <div className="band-item" key={item.en[0]}>
              <div className="band-icon">{item.ic}</div>
              <div className="band-title">{lang === 'ar' ? item.ar[0] : item.en[0]}</div>
              <div className="band-text">{lang === 'ar' ? item.ar[1] : item.en[1]}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="eyebrow">{lang === 'ar' ? 'عقارات مختارة' : 'Featured Properties'}</div>
        <h2 className="section-h">{lang === 'ar' ? <>العقارات <em>المميزة</em></> : <>Luxury <em>Featured</em></>}</h2>
        <div className="props-grid">
          {featured.map(p => (
            <PropertyCard
              key={p.id}
              p={p}
              onClick={prop => { setDetail(prop); setPage('detail'); }}
              favorites={favorites}
              onToggleFav={onToggleFav}
              lang={lang}
            />
          ))}
        </div>
        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button className="fbtn" style={{ fontSize: 15, padding: '12px 44px' }} onClick={() => setPage('properties')}>
            {lang === 'ar' ? 'عرض جميع العقارات ←' : 'View All Properties →'}
          </button>
        </div>
      </div>

      <div style={{ background: 'var(--onyx2)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
        <div className="section">
          <div className="eyebrow">{lang === 'ar' ? 'أحدث الإضافات' : 'Latest Additions'}</div>
          <h2 className="section-h">{lang === 'ar' ? <>عقارات <em>جديدة</em></> : <>New <em>Arrivals</em></>}</h2>
          <div className="props-grid">
            {recent.map(p => (
              <PropertyCard
                key={p.id}
                p={p}
                onClick={prop => { setDetail(prop); setPage('detail'); }}
                favorites={favorites}
                onToggleFav={onToggleFav}
                lang={lang}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
