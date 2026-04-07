import React from 'react';
import { Language } from '../types';
import { t } from '../translations';

interface AboutPageProps {
  lang: Language;
}

export function AboutPage({ lang }: AboutPageProps) {
  return (
    <div className="page">
      <div className="section">
        <div className="about-split">
          <div>
            <div className="eyebrow">{t('about.title', lang)}</div>
            <h2 className="section-h">
              {lang === 'ar' ? (
                <>شركاؤك في<br /><em>العقارات الفاخرة</em></>
              ) : (
                <>Your Partners in<br /><em>Luxury Real Estate</em></>
              )}
            </h2>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 18, fontSize: 15 }}>
              {lang === 'ar' 
                ? 'Mahal هي منصة عقارية رائدة في مصر، تأسست عام 2014 بهدف ربط المشترين والمستأجرين بأفضل العقارات بشفافية تامة وثقة عالية.'
                : 'Mahal is a leading real estate platform in Egypt, founded in 2014 with the aim of connecting buyers and tenants with the best properties with full transparency and high trust.'}
            </p>
            <p style={{ color: 'var(--muted)', lineHeight: 1.9, marginBottom: 24, fontSize: 15 }}>
              {lang === 'ar'
                ? 'نؤمن بأن إيجاد العقار المثالي يجب أن يكون تجربة ممتعة وسلسة، لذلك نجمع بين التكنولوجيا الحديثة وخبرة فريقنا المتخصص.'
                : 'We believe that finding the perfect property should be an enjoyable and seamless experience, so we combine modern technology with the expertise of our specialized team.'}
            </p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              {[
                ['🏆', lang === 'ar' ? 'رائدون في السوق' : 'Market Leaders'],
                ['✅', lang === 'ar' ? 'موثوقية مضمونة' : 'Guaranteed Reliability'],
                ['🤝', lang === 'ar' ? 'شراكات استراتيجية' : 'Strategic Partnerships']
              ].map(([ic, l]) => (
                <div key={l} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 16px', border: '1px solid var(--border)', borderRadius: 40, fontSize: 13, color: 'var(--cream-dk)' }}>
                  {ic} {l}
                </div>
              ))}
            </div>
          </div>
          <div className="about-img-wrap">
            <img src="https://images.unsplash.com/photo-1486325212027-8081e485255e?w=700&q=80" alt={lang === 'ar' ? 'مكتبنا' : 'Our Office'} referrerPolicy="no-referrer" />
          </div>
        </div>
      </div>

      <div className="band">
        <div className="band-inner">
          {[
            ['🏆', lang === 'ar' ? '+10 سنوات' : '+10 Years', lang === 'ar' ? 'خبرة في السوق المصري' : 'Experience in Egypt market'],
            ['🤝', lang === 'ar' ? '+200 عميل' : '+200 Clients', lang === 'ar' ? 'يثقون في خدماتنا' : 'Trust our services'],
            ['🏠', lang === 'ar' ? '+500 عقار' : '+500 Properties', lang === 'ar' ? 'في كل المناطق' : 'In all areas'],
            ['⭐', lang === 'ar' ? 'جودة مضمونة' : 'Guaranteed Quality', lang === 'ar' ? 'فحص دقيق لكل عقار' : 'Thorough inspection for each property']
          ].map(([ic, t, tx]) => (
            <div className="band-item" key={t}>
              <div className="band-icon">{ic}</div>
              <div className="band-title">{t}</div>
              <div className="band-text">{tx}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <div className="eyebrow">{lang === 'ar' ? 'الفريق' : 'Team'}</div>
        <h2 className="section-h">{lang === 'ar' ? <>تعرف على <em>فريقنا</em></> : <>Meet our <em>Team</em></>}</h2>
        <div className="team-grid">
          {[
            [lang === 'ar' ? 'ك' : 'K', lang === 'ar' ? 'كريم العقاد' : 'Karim El-Akkad', lang === 'ar' ? 'المؤسس والرئيس التنفيذي' : 'Founder & CEO', lang === 'ar' ? 'رؤية استراتيجية وخبرة 15 عاماً في سوق العقارات المصري' : 'Strategic vision and 15 years of experience in the Egyptian real estate market'],
            [lang === 'ar' ? 'ن' : 'N', lang === 'ar' ? 'نورهان مصطفى' : 'Nourhan Mostafa', lang === 'ar' ? 'مديرة التسويق' : 'Marketing Manager', lang === 'ar' ? 'متخصصة في التسويق الرقمي والعلامات التجارية الفاخرة' : 'Specialist in digital marketing and luxury branding'],
            [lang === 'ar' ? 'م' : 'M', lang === 'ar' ? 'محمد سمير' : 'Mohamed Samir', lang === 'ar' ? 'مدير التطوير' : 'Development Manager', lang === 'ar' ? 'مهندس برمجيات بخبرة في منصات العقارات الكبرى' : 'Software engineer with experience in major real estate platforms'],
            [lang === 'ar' ? 'ر' : 'R', lang === 'ar' ? 'رنا حلمي' : 'Rana Helmy', lang === 'ar' ? 'مستشارة عقارية' : 'Real Estate Consultant', lang === 'ar' ? 'خبيرة في تقييم العقارات الفاخرة والساحل الشمالي' : 'Expert in luxury property valuation and North Coast'],
          ].map(([av, n, r, b]) => (
            <div className="team-card" key={n}>
              <div className="team-avatar">{av}</div>
              <div className="team-name">{n}</div>
              <div className="team-role">{r}</div>
              <div className="team-bio">{b}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
