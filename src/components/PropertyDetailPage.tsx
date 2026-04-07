import { useState } from 'react';
import { Property, User, Page, Language } from '../types';
import { MOCK_PROPERTIES, OWNERS } from '../constants';
import { PropertyCard } from './PropertyCards';
import { t, translateTerm } from '../translations';

interface PropertyDetailPageProps {
  p: Property | null;
  setPage: (page: Page) => void;
  setDetail: (p: Property) => void;
  user: User | null;
  favorites: number[];
  onToggleFav: (id: number) => void;
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  lang: Language;
}

export function PropertyDetailPage({ p, setPage, setDetail, user, favorites, onToggleFav, showToast, lang }: PropertyDetailPageProps) {
  const [activeImg, setActiveImg] = useState(0);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: user?.name || '', phone: '', msg: '' });

  if (!p) return null;

  const owner = OWNERS.find(o => o.email === p.ownerEmail) || OWNERS[0];
  const similar = MOCK_PROPERTIES.filter(x => x.id !== p.id && x.type === p.type).slice(0, 3);
  const isFav = favorites.includes(p.id);
  const locale = lang === 'ar' ? 'ar-EG' : 'en-US';
  const currency = lang === 'ar' ? 'ج.م' : 'EGP';

  const handleSend = () => {
    if (!form.name || !form.phone) {
      showToast(lang === 'ar' ? 'يرجى ملء جميع الحقول' : 'Please fill all fields', 'error');
      return;
    }
    setSent(true);
    showToast(lang === 'ar' ? 'تم إرسال استفسارك بنجاح!' : 'Your inquiry has been sent successfully!');
  };

  return (
    <div className="page" style={{ animation: 'fadeIn .4s both' }}>
      <div className="detail-cover">
        <img className="detail-cover-img" src={p.images[activeImg]} alt={p.title} referrerPolicy="no-referrer" />
        <div className="detail-cover-overlay">
          <div style={{ display: 'flex', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
            <button
              onClick={() => setPage('properties')}
              style={{
                background: 'rgba(0,0,0,0.55)',
                border: '1px solid rgba(255,255,255,0.15)',
                color: 'white',
                padding: '7px 16px',
                borderRadius: 4,
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontSize: 13
              }}
            >
              {lang === 'ar' ? '← العودة' : '← Back'}
            </button>
            <span className={`prop-badge ${p.status === 'للبيع' ? 'badge-sell' : 'badge-rent'}`} style={{ position: 'static', display: 'inline-block' }}>
              {translateTerm(p.status, lang)}
            </span>
            {p.featured && <span className="prop-featured" style={{ position: 'static', display: 'inline-block' }}>⭐ {t('prop.featured', lang)}</span>}
          </div>
          <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: 'clamp(26px,4vw,46px)', fontWeight: 600 }}>
            {lang === 'ar' ? p.title : (p.title_en || p.title)}
          </h1>
          <div style={{ color: 'var(--cream-dk)', fontSize: 14, marginTop: 8 }}>📍 {translateTerm(p.location, lang)}</div>
        </div>
      </div>

      <div className="detail-content">
        <div>
          {p.images.length > 1 && (
            <div className="detail-gallery">
              {p.images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  alt=""
                  className={activeImg === i ? 'active' : ''}
                  onClick={() => setActiveImg(i)}
                  referrerPolicy="no-referrer"
                />
              ))}
            </div>
          )}

          <div className="detail-section-title">{lang === 'ar' ? 'مواصفات العقار' : 'Property Specifications'}</div>
          <div className="detail-specs-grid">
            {[
              [t('filter.type', lang), translateTerm(p.type, lang)],
              [t('filter.status', lang), translateTerm(p.status, lang)],
              [t('prop.area', lang), p.area + (lang === 'ar' ? ' م²' : ' m²')],
              ...(p.beds > 0 ? [[t('prop.beds', lang), p.beds]] : []),
              ...(p.baths > 0 ? [[t('prop.baths', lang), p.baths]] : []),
              ...(p.floor !== null ? [[lang === 'ar' ? 'الطابق' : 'Floor', p.floor === 0 ? (lang === 'ar' ? 'أرضي' : 'Ground') : p.floor]] : []),
              [lang === 'ar' ? 'مفروشة' : 'Furnished', p.furnished ? (lang === 'ar' ? 'نعم ✓' : 'Yes ✓') : (lang === 'ar' ? 'لا' : 'No')],
              [lang === 'ar' ? 'الموقع' : 'Location', translateTerm(p.location, lang)],
            ].map(([k, v]) => (
              <div className="detail-spec" key={k as string}>
                <div className="detail-spec-val">{v}</div>
                <div className="detail-spec-key">{k as string}</div>
              </div>
            ))}
          </div>

          <div className="detail-section-title" style={{ marginTop: 8 }}>{lang === 'ar' ? 'وصف العقار' : 'Property Description'}</div>
          <p className="detail-desc">{lang === 'ar' ? p.desc : (p.desc_en || p.desc)}</p>

          <div className="detail-section-title">{lang === 'ar' ? 'المرافق والخدمات' : 'Amenities & Services'}</div>
          <div className="amenities-list">
            {p.amenities.map(a => <span className="amenity-pill" key={a}>✓ {a}</span>)}
          </div>

          <div className="detail-section-title">{lang === 'ar' ? 'الموقع على الخريطة' : 'Location on Map'}</div>
          <div style={{ background: 'var(--onyx3)', border: '1px solid var(--border)', borderRadius: 8, height: 200, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--muted)', fontSize: 14, marginBottom: 32 }}>
            🗺️ {lang === 'ar' ? 'خريطة' : 'Map of'} {translateTerm(p.location, lang)}
          </div>
        </div>

        <div>
          <div className="price-box">
            <div className="price-label">{lang === 'ar' ? 'السعر' : 'Price'}</div>
            <div className="price-big">{p.price.toLocaleString(locale)} {currency}</div>
            {p.status === 'للإيجار' && <div className="price-per">{lang === 'ar' ? 'شهرياً' : 'monthly'}</div>}
            <div style={{ fontSize: 12, color: 'var(--muted)', marginBottom: 22 }}>
              {p.area > 0 && `${Math.round(p.price / p.area).toLocaleString(locale)} ${currency} / ${lang === 'ar' ? 'م²' : 'm²'}`}
            </div>

            <button className="btn-gold">📞 {lang === 'ar' ? 'اتصل بالمالك' : 'Call Owner'}</button>
            <button className="btn-outline" style={{ marginBottom: 10 }}>💬 {lang === 'ar' ? 'مراسلة' : 'Message'}</button>
            <button
              className="btn-outline"
              onClick={() => onToggleFav(p.id)}
              style={{ borderColor: isFav ? 'var(--gold)' : undefined, color: isFav ? 'var(--gold)' : undefined }}
            >
              {isFav ? (lang === 'ar' ? '❤️ في المفضلة' : '❤️ In Favorites') : (lang === 'ar' ? '🤍 أضف للمفضلة' : '🤍 Add to Favorites')}
            </button>

            <div className="owner-row" onClick={() => {}}>
              <div className="owner-av">{owner.name[0]}</div>
              <div>
                <div className="owner-name">{owner.name}</div>
                <div className="owner-phone">📞 {owner.phone}</div>
              </div>
              <span style={{ [lang === 'ar' ? 'marginRight' : 'marginLeft']: 'auto', fontSize: 12, color: 'var(--gold)' }}>
                {lang === 'ar' ? 'عرض الملف ←' : 'View Profile →'}
              </span>
            </div>
          </div>

          <div className="contact-form-box">
            <div className="cf-title">{lang === 'ar' ? 'أرسل استفساراً' : 'Send an Inquiry'}</div>
            {sent ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: 36, marginBottom: 10 }}>✅</div>
                <div style={{ fontWeight: 700, marginBottom: 6 }}>{lang === 'ar' ? 'تم الإرسال!' : 'Sent!'}</div>
                <div style={{ fontSize: 13, color: 'var(--muted)' }}>{lang === 'ar' ? 'سيتواصل معك المالك قريباً.' : 'The owner will contact you soon.'}</div>
                <button className="fbtn" style={{ marginTop: 16 }} onClick={() => setSent(false)}>{lang === 'ar' ? 'إرسال آخر' : 'Send another'}</button>
              </div>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'الاسم' : 'Name'}</label>
                  <input
                    className="form-input"
                    placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Your full name'}
                    value={form.name}
                    onChange={e => setForm({ ...form, name: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'رقم الهاتف' : 'Phone Number'}</label>
                  <input
                    className="form-input"
                    placeholder="01xxxxxxxxx"
                    dir="ltr"
                    value={form.phone}
                    onChange={e => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'رسالتك' : 'Your Message'}</label>
                  <textarea
                    className="form-textarea"
                    placeholder={lang === 'ar' ? 'أنا مهتم بهذا العقار...' : 'I am interested in this property...'}
                    value={form.msg}
                    onChange={e => setForm({ ...form, msg: e.target.value })}
                  />
                </div>
                <button className="btn-gold" onClick={handleSend}>{lang === 'ar' ? 'إرسال ✈️' : 'Send ✈️'}</button>
              </>
            )}
          </div>
        </div>
      </div>

      {similar.length > 0 && (
        <div className="section" style={{ paddingTop: 0 }}>
          <div className="eyebrow">{lang === 'ar' ? 'عقارات مشابهة' : 'Similar Properties'}</div>
          <h2 className="section-h" style={{ marginBottom: 30 }}>{lang === 'ar' ? <>قد <em>يعجبك أيضاً</em></> : <>You might <em>also like</em></>}</h2>
          <div className="props-grid">
            {similar.map(x => (
              <PropertyCard
                key={x.id}
                p={x}
                favorites={favorites}
                onToggleFav={onToggleFav}
                onClick={prop => { window.scrollTo(0, 0); setDetail(prop); }}
                lang={lang}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
