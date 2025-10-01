import React, { useState, Suspense, lazy } from 'react';
import Header from './components/Header';
import HeroSlider from './components/HeroSlider';
import Bestsellers from './components/Bestsellers';
import AdditionalOptions from './components/AdditionalOptions';
import WhyChooseUs from './components/WhyChooseUs';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import QuoteFormModal from './components/QuoteFormModal';
import InsuranceFormModal from './components/InsuranceFormModal';

// Lazy-load page components for code splitting
const PuntaSalPage = lazy(() => import('./pages/PuntaSalPage'));
const IquitosLodgePage = lazy(() => import('./pages/IquitosLodgePage'));
const CuscoPage = lazy(() => import('./pages/CuscoPage'));
const VaraderoHabanaPage = lazy(() => import('./pages/VaraderoHabanaPage'));
const CartagenaPage = lazy(() => import('./pages/CartagenaPage'));
const EuropaPage = lazy(() => import('./pages/EuropaPage'));

// Fallback component to show while lazy components are loading
const LoadingFallback = () => (
  <div className="flex justify-center items-center h-screen w-full">
    <div className="text-center">
      <svg className="animate-spin h-10 w-10 text-[#1856C5] mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      <p className="mt-4 text-lg font-semibold text-[#0D2B5B]">Cargando tu próxima aventura...</p>
    </div>
  </div>
);


const App: React.FC = () => {
  const [view, setView] = useState('home'); // 'home' | 'puntaSal' | 'iquitos' | 'cusco' | 'varaderoHabana' | 'cartagena' | 'europa'
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isInsuranceModalOpen, setIsInsuranceModalOpen] = useState(false);

  const handleSelectPackage = (id: number) => {
    if (id === 1) { // Decameron Punta Sal
      setView('puntaSal');
      window.scrollTo(0, 0);
    } else if (id === 2) { // Iquitos Lodge
      setView('iquitos');
      window.scrollTo(0, 0);
    } else if (id === 3) { // Cusco Mágico
      setView('cusco');
      window.scrollTo(0, 0);
    } else if (id === 7) { // Varadero & Habana
      setView('varaderoHabana');
      window.scrollTo(0, 0);
    } else if (id === 8) { // Cartagena
      setView('cartagena');
      window.scrollTo(0, 0);
    } else if (id === 9) { // Europa
      setView('europa');
      window.scrollTo(0, 0);
    }
  };

  const handleGoHome = () => {
    setView('home');
    window.scrollTo(0, 0);
  };
  
  const isHomePage = view === 'home';

  const openQuoteModal = () => setIsQuoteModalOpen(true);
  const closeQuoteModal = () => setIsQuoteModalOpen(false);

  const openInsuranceModal = () => setIsInsuranceModalOpen(true);
  const closeInsuranceModal = () => setIsInsuranceModalOpen(false);


  return (
    <div className={isHomePage ? "bg-gray-50 text-[#0D2B5B]" : "bg-white text-[#0D2B5B]"}>
      <Header onBack={!isHomePage ? handleGoHome : undefined} onOpenQuote={openQuoteModal} />
      <main>
        {isHomePage ? (
          <>
            <HeroSlider onPackageSelect={handleSelectPackage} />
            <Bestsellers onPackageSelect={handleSelectPackage} />
            <AdditionalOptions onOpenQuote={openQuoteModal} onOpenInsurance={openInsuranceModal} />
            <WhyChooseUs />
            <Newsletter />
          </>
        ) : (
          <Suspense fallback={<LoadingFallback />}>
            {view === 'puntaSal' && <PuntaSalPage />}
            {view === 'iquitos' && <IquitosLodgePage />}
            {view === 'cusco' && <CuscoPage />}
            {view === 'varaderoHabana' && <VaraderoHabanaPage />}
            {view === 'cartagena' && <CartagenaPage />}
            {view === 'europa' && <EuropaPage />}
          </Suspense>
        )}
      </main>
      <Footer />
      <QuoteFormModal isOpen={isQuoteModalOpen} onClose={closeQuoteModal} />
      <InsuranceFormModal isOpen={isInsuranceModalOpen} onClose={closeInsuranceModal} />
    </div>
  );
};

export default App;