import { useState, useEffect, useCallback } from 'react';
import { Page, Property, User, Language } from './types';
import { useToast } from './hooks/useScrolled';
import { Navbar, Footer } from './components/Layout';
import { HomePage } from './components/HomePage';
import { PropertiesPage } from './components/PropertiesPage';
import { PropertyDetailPage } from './components/PropertyDetailPage';
import { FavoritesPage } from './components/FavoritesPage';
import { ProfilePage } from './components/ProfilePage';
import { AuthPage } from './components/AuthPage';
import { OwnerDashboard } from './components/OwnerDashboard';
import { AdminDashboard } from './components/AdminDashboard';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { ToastContainer } from './components/Common';

export default function App() {
  const [page, setPage] = useState<Page>('home');
  const [lang, setLang] = useState<Language>('ar');
  const [detail, setDetail] = useState<Property | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);
  const { toasts, show: showToast } = useToast();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [page]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const handleSetDetail = useCallback((p: Property) => {
    setDetail(p);
    setPage('detail');
  }, []);

  const handleToggleFav = useCallback((id: number) => {
    if (!user) {
      showToast(lang === 'ar' ? 'يرجى تسجيل الدخول لحفظ العقارات' : 'Please login to save properties', 'error');
      return;
    }
    setFavorites(prev => {
      const isIn = prev.includes(id);
      showToast(isIn 
        ? (lang === 'ar' ? 'تم إزالة العقار من المفضلة' : 'Property removed from favorites') 
        : (lang === 'ar' ? 'تم إضافة العقار للمفضلة ❤️' : 'Property added to favorites ❤️')
      );
      return isIn ? prev.filter(x => x !== id) : [...prev, id];
    });
  }, [user, showToast, lang]);

  const noFooter: Page[] = ['auth', 'owner-dash', 'admin-dash'];

  const sharedProps = {
    setPage,
    setDetail: handleSetDetail,
    favorites,
    onToggleFav: handleToggleFav,
    lang
  };

  return (
    <>
      <Navbar
        page={page}
        setPage={setPage}
        user={user}
        onLogout={() => {
          setUser(null);
          setFavorites([]);
          setPage('home');
          showToast(lang === 'ar' ? 'تم تسجيل الخروج بنجاح' : 'Logged out successfully');
        }}
        favorites={favorites}
        lang={lang}
        setLang={setLang}
      />

      {page === 'home' && <HomePage {...sharedProps} />}
      {page === 'properties' && <PropertiesPage {...sharedProps} />}
      {page === 'detail' && (
        <PropertyDetailPage
          p={detail}
          setPage={setPage}
          setDetail={handleSetDetail}
          user={user}
          favorites={favorites}
          onToggleFav={handleToggleFav}
          showToast={showToast}
          lang={lang}
        />
      )}
      {page === 'favorites' && <FavoritesPage {...sharedProps} user={user} />}
      {page === 'profile' && (
        <ProfilePage
          user={user}
          setUser={setUser}
          setPage={setPage}
          showToast={showToast}
          favorites={favorites}
          lang={lang}
        />
      )}
      {page === 'about' && <AboutPage lang={lang} />}
      {page === 'contact' && <ContactPage showToast={showToast} lang={lang} />}
      {page === 'auth' && <AuthPage setPage={setPage} setUser={setUser} lang={lang} />}
      {page === 'owner-dash' && (
        <OwnerDashboard
          user={user}
          setPage={setPage}
          setDetail={handleSetDetail}
          lang={lang}
        />
      )}
      {page === 'admin-dash' && (
        <AdminDashboard
          user={user}
          setPage={setPage}
          lang={lang}
        />
      )}

      {!noFooter.includes(page) && <Footer setPage={setPage} lang={lang} />}

      <ToastContainer toasts={toasts} />
    </>
  );
}
