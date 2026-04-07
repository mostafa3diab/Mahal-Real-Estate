import { Property, Page, User, Language } from '../types';
import { MOCK_PROPERTIES } from '../constants';
import { PropertyCard } from './PropertyCards';
import { t } from '../translations';

interface FavoritesPageProps {
  setPage: (page: Page) => void;
  setDetail: (p: Property) => void;
  favorites: number[];
  onToggleFav: (id: number) => void;
  user: User | null;
  lang: Language;
}

export function FavoritesPage({ setPage, setDetail, favorites, onToggleFav, user, lang }: FavoritesPageProps) {
  const favProps = MOCK_PROPERTIES.filter(p => favorites.includes(p.id));

  if (!user) {
    return (
      <div className="page">
        <div className="section" style={{ textAlign: 'center', padding: '120px 40px' }}>
          <div style={{ fontSize: 60, marginBottom: 20 }}>🔐</div>
          <div style={{ fontFamily: 'var(--font-serif)', fontSize: 32, marginBottom: 12 }}>
            {lang === 'ar' ? 'تسجيل الدخول مطلوب' : 'Login Required'}
          </div>
          <p style={{ color: 'var(--muted)', marginBottom: 28 }}>
            {lang === 'ar' ? 'يجب تسجيل الدخول لعرض المفضلة وحفظ العقارات.' : 'You must log in to view favorites and save properties.'}
          </p>
          <button className="fbtn" style={{ padding: '12px 36px' }} onClick={() => setPage('auth')}>
            {t('nav.login', lang)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page">
      <div className="section">
        <div className="eyebrow">{lang === 'ar' ? 'قائمتي' : 'My List'}</div>
        <h2 className="section-h">{lang === 'ar' ? <>العقارات <em>المفضلة</em></> : <>Favorite <em>Properties</em></>}</h2>

        {favProps.length === 0 ? (
          <div className="fav-empty">
            <div className="fav-empty-icon">🤍</div>
            <div className="fav-empty-title">{lang === 'ar' ? 'قائمتك فارغة' : 'Your list is empty'}</div>
            <p className="fav-empty-text">
              {lang === 'ar' ? 'ابدأ بإضافة العقارات التي تعجبك بالضغط على أيقونة القلب' : 'Start adding properties you like by clicking the heart icon'}
            </p>
            <button className="fbtn" style={{ padding: '12px 40px' }} onClick={() => setPage('properties')}>
              {lang === 'ar' ? 'استعرض العقارات ←' : 'Browse Properties ←'}
            </button>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <span style={{ color: 'var(--muted)', fontSize: 13 }}>
                {lang === 'ar' ? <>{favProps.length} عقار محفوظ</> : <>{favProps.length} saved properties</>}
              </span>
              <button
                onClick={() => { if (window.confirm(lang === 'ar' ? 'إزالة جميع العقارات المحفوظة؟' : 'Remove all saved properties?')) favProps.forEach(p => onToggleFav(p.id)); }}
                style={{ background: 'none', border: '1px solid var(--border)', color: 'var(--muted)', padding: '7px 16px', borderRadius: 'var(--r)', fontSize: 12, cursor: 'pointer', transition: 'var(--trans)' }}
              >
                🗑 {lang === 'ar' ? 'إزالة الكل' : 'Remove All'}
              </button>
            </div>
            <div className="props-grid">
              {favProps.map(p => (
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
          </>
        )}
      </div>
    </div>
  );
}
