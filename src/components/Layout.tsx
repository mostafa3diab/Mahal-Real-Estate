import { Property, User, Page, Language } from '../types';
import { useScrolled } from '../hooks/useScrolled';
import { t } from '../translations';

interface NavbarProps {
  page: Page;
  setPage: (page: Page) => void;
  user: User | null;
  onLogout: () => void;
  favorites: number[];
  lang: Language;
  setLang: (lang: Language) => void;
}

export function Navbar({ page, setPage, user, onLogout, favorites, lang, setLang }: NavbarProps) {
  const scrolled = useScrolled();
  const links: { key: Page; label: string }[] = [
    { key: 'home', label: t('nav.home', lang) },
    { key: 'properties', label: t('nav.properties', lang) },
    { key: 'about', label: t('nav.about', lang) },
    { key: 'contact', label: t('nav.contact', lang) },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-brand" onClick={() => setPage('home')}>
        <div>
          <div className="nav-brand-logo">Mahal</div>
          <div className="nav-brand-sub">{lang === 'ar' ? 'العقارات الفاخرة' : 'Luxury Real Estate'}</div>
        </div>
      </div>
      <div className="nav-links">
        {links.map(l => (
          <button
            key={l.key}
            className={`nav-link ${page === l.key ? 'active' : ''}`}
            onClick={() => setPage(l.key)}
          >
            {l.label}
          </button>
        ))}
        <div className="nav-divider" />
        <button 
          className="lang-toggle" 
          onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
          title={lang === 'ar' ? 'Switch to English' : 'التحويل للعربية'}
        >
          {lang === 'ar' ? 'EN' : 'AR'}
        </button>
        <div className="nav-divider" />
        {user ? (
          <>
            <button
              className="nav-link"
              onClick={() => setPage(user.role === 'admin' ? 'admin-dash' : 'owner-dash')}
            >
              {user.role === 'admin' ? (lang === 'ar' ? '🔐 الإدارة' : '🔐 Admin') : (lang === 'ar' ? '📊 لوحتي' : '📊 My Dash')}
            </button>
            <button
              className={`nav-fav-btn ${page === 'favorites' ? 'active' : ''}`}
              onClick={() => setPage('favorites')}
              title={t('nav.favorites', lang)}
            >
              ❤️
              {favorites.length > 0 && <span className="nav-fav-badge">{favorites.length}</span>}
            </button>
            <div className="nav-user" onClick={() => setPage('profile')}>
              <div className="nav-avatar">{user.name[0]}</div>
              <span className="nav-username">{user.name}</span>
            </div>
            <button className="nav-btn-outline" onClick={onLogout}>{t('nav.logout', lang)}</button>
          </>
        ) : (
          <>
            <button className="nav-btn-outline" onClick={() => setPage('auth')}>{t('nav.login', lang)}</button>
            <button className="nav-btn" onClick={() => setPage('auth')}>{t('auth.btn.register', lang)}</button>
          </>
        )}
      </div>
    </nav>
  );
}

interface FooterProps {
  setPage: (page: Page) => void;
  lang: Language;
}

export function Footer({ setPage, lang }: FooterProps) {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <div className="footer-logo">Mahal</div>
            <p className="footer-tagline">{t('footer.desc', lang)}</p>
            <div style={{ display: 'flex', gap: 10, marginTop: 16 }}>
              {['𝕏', 'in', 'f'].map(s => (
                <div
                  key={s}
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: 6,
                    background: 'var(--onyx3)',
                    border: '1px solid var(--border)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 13,
                    cursor: 'pointer',
                    transition: 'var(--trans)',
                    color: 'var(--muted)'
                  }}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="footer-col-title">{t('footer.links', lang)}</div>
            {[
              ['home', t('nav.home', lang)],
              ['properties', t('nav.properties', lang)],
              ['about', t('nav.about', lang)],
              ['contact', t('nav.contact', lang)]
            ].map(([k, l]) => (
              <button key={k} className="footer-link" onClick={() => setPage(k as Page)}>{l}</button>
            ))}
          </div>
          <div>
            <div className="footer-col-title">{lang === 'ar' ? 'أنواع العقارات' : 'Property Types'}</div>
            {(lang === 'ar' ? ['شقق', 'فيلات', 'دوبلكس', 'توين هاوس', 'أراضي', 'تجاري'] : ['Apartments', 'Villas', 'Duplexes', 'Twin Houses', 'Lands', 'Commercial']).map(l => (
              <span key={l} className="footer-link">{l}</span>
            ))}
          </div>
          <div>
            <div className="footer-col-title">{t('footer.contact', lang)}</div>
            <span className="footer-link">📞 +20 100 000 0000</span>
            <span className="footer-link">✉️ info@mahal.com</span>
            <span className="footer-link">🗺️ {lang === 'ar' ? 'القاهرة الجديدة، مصر' : 'New Cairo, Egypt'}</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span className="footer-copy">{t('footer.rights', lang)}</span>
          <span className="footer-copy">{lang === 'ar' ? 'صُنع بـ ❤️ في مصر' : 'Made with ❤️ in Egypt'}</span>
        </div>
      </div>
    </footer>
  );
}
