import { useState } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MenuSections } from './components/MenuSections';
import { OurSpaceSection } from './components/OurSpaceSection';
import { Footer } from './components/Footer';
import { ReservationModal } from './components/ReservationModal';
import { NavTabId } from './data/menuData';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTabId>('all');
  const [isReservationOpen, setIsReservationOpen] = useState(false);

  const handleSelectTab = (tab: NavTabId, scrollToSection = false) => {
    setActiveTab(tab);
    if (scrollToSection && tab !== 'all') {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(`secao-${tab}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    }
  };

  const showLocalSection = activeTab === 'all' || activeTab === 'local';

  return (
    <div className="min-h-screen bg-[#121212] text-[#F4EFE6] flex flex-col">
      <Header
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        onOpenReservation={() => setIsReservationOpen(true)}
      />

      <div className="flex-1">
        <HeroSection
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          onOpenReservation={() => setIsReservationOpen(true)}
        />

        <MenuSections
          activeTab={activeTab}
          onResetFilter={() => setActiveTab('all')}
        />

        {showLocalSection && (
          <OurSpaceSection
            onOpenReservation={() => setIsReservationOpen(true)}
            isStandaloneView={activeTab === 'local'}
            onBackToMenu={() => setActiveTab('all')}
          />
        )}
      </div>

      <Footer onOpenReservation={() => setIsReservationOpen(true)} />

      <ReservationModal
        isOpen={isReservationOpen}
        onClose={() => setIsReservationOpen(false)}
      />
    </div>
  );
}
