import { useState } from 'react';
import { Language } from '../types';
import { t } from '../translations';

interface ContactPageProps {
  showToast: (msg: string, type?: 'success' | 'error' | 'info') => void;
  lang: Language;
}

export function ContactPage({ showToast, lang }: ContactPageProps) {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ 
    name: '', 
    phone: '', 
    email: '', 
    subject: lang === 'ar' ? 'استفسار عام' : 'General Inquiry', 
    msg: '' 
  });

  const handleSend = () => {
    if (!form.name || !form.email) {
      showToast(lang === 'ar' ? 'يرجى ملء الحقول المطلوبة' : 'Please fill required fields', 'error');
      return;
    }
    setSent(true);
    showToast(lang === 'ar' ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.' : 'Message sent successfully! We will contact you soon.');
  };

  return (
    <div className="page">
      <div className="section">
        <div className="eyebrow">{t('contact.title', lang)}</div>
        <h2 className="section-h">
          {lang === 'ar' ? <>نحن هنا <em>لمساعدتك</em></> : <>We are here <em>to help</em></>}
        </h2>
        <div className="contact-split">
          <div>
            {[
              ['📞', lang === 'ar' ? 'اتصل بنا' : 'Call Us', lang === 'ar' ? '+20 100 000 0000\nالأحد – الخميس، ٩ص – ٦م' : '+20 100 000 0000\nSun – Thu, 9am – 6pm'],
              ['✉️', lang === 'ar' ? 'البريد الإلكتروني' : 'Email', 'info@mahal.com\nsupport@mahal.com'],
              ['🗺️', lang === 'ar' ? 'موقعنا' : 'Our Location', lang === 'ar' ? 'القاهرة الجديدة، التجمع الخامس\nمصر' : 'New Cairo, 5th Settlement\nEgypt'],
              ['⏰', lang === 'ar' ? 'ساعات العمل' : 'Working Hours', lang === 'ar' ? 'الأحد – الخميس: ٩ص – ٦م\nالجمعة – السبت: ١٠ص – ٢م' : 'Sun – Thu: 9am – 6pm\nFri – Sat: 10am – 2pm']
            ].map(([ic, t_label, tx]) => (
              <div className="contact-info-item" key={t_label}>
                <div className="ci-icon">{ic}</div>
                <div><div className="ci-title">{t_label}</div><div className="ci-text" style={{ whiteSpace: 'pre-line' }}>{tx}</div></div>
              </div>
            ))}
          </div>
          <div className="form-box">
            {sent ? (
              <div style={{ textAlign: 'center', padding: '30px 0' }}>
                <div style={{ fontSize: 44, marginBottom: 14 }}>✅</div>
                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>{lang === 'ar' ? 'تم الإرسال بنجاح!' : 'Sent successfully!'}</div>
                <p style={{ color: 'var(--muted)', fontSize: 14 }}>{lang === 'ar' ? 'سنتواصل معك في أقرب وقت.' : 'We will contact you as soon as possible.'}</p>
                <button className="fbtn" style={{ marginTop: 20 }} onClick={() => setSent(false)}>{lang === 'ar' ? 'إرسال رسالة أخرى' : 'Send another message'}</button>
              </div>
            ) : (
              <>
                <div className="form-box-title">{lang === 'ar' ? 'أرسل لنا رسالة' : 'Send us a message'}</div>
                <div className="form-row">
                  <div className="form-group"><label className="form-label">{lang === 'ar' ? 'الاسم *' : 'Name *'}</label><input className="form-input" placeholder={lang === 'ar' ? 'اسمك الكامل' : 'Full Name'} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
                  <div className="form-group"><label className="form-label">{lang === 'ar' ? 'الهاتف' : 'Phone'}</label><input className="form-input" placeholder="01xxxxxxxxx" dir="ltr" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
                </div>
                <div className="form-group"><label className="form-label">{lang === 'ar' ? 'البريد الإلكتروني *' : 'Email *'}</label><input className="form-input" type="email" placeholder="example@email.com" dir="ltr" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
                <div className="form-group">
                  <label className="form-label">{lang === 'ar' ? 'الموضوع' : 'Subject'}</label>
                  <select className="form-select" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })}>
                    {(lang === 'ar' ? ['استفسار عام', 'عقار للبيع', 'عقار للإيجار', 'شكوى', 'اقتراح', 'شراكة تجارية'] : ['General Inquiry', 'Property for Sale', 'Property for Rent', 'Complaint', 'Suggestion', 'Business Partnership']).map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>
                <div className="form-group"><label className="form-label">{lang === 'ar' ? 'الرسالة' : 'Message'}</label><textarea className="form-textarea" placeholder={lang === 'ar' ? 'اكتب رسالتك هنا...' : 'Write your message here...'} value={form.msg} onChange={e => setForm({ ...form, msg: e.target.value })} /></div>
                <button className="btn-gold" onClick={handleSend}>{lang === 'ar' ? 'إرسال الرسالة ✈️' : 'Send Message ✈️'}</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
