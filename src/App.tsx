import { useState } from 'react';
import LandingPage from './components/LandingPage';
import EmergencyMode from './components/EmergencyMode';
import MedicineOrder from './components/MedicineOrder';
import RescueNetwork from './components/RescueNetwork';
import DosageGuide from './components/DosageGuide';
import CommunityHub from './components/CommunityHub';

type Section = 'landing' | 'emergency' | 'order' | 'rescue' | 'dosage' | 'community';

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('landing');
  const [userPoints, setUserPoints] = useState(0);

  const handleNavigate = (section: Section) => {
    setCurrentSection(section);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBack = () => {
    setCurrentSection('landing');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (currentSection) {
      case 'emergency':
        return <EmergencyMode onBack={handleBack} />;
      case 'order':
        return <MedicineOrder onBack={handleBack} />;
      case 'rescue':
        return (
          <RescueNetwork
            onBack={handleBack}
            userPoints={userPoints}
            onPointsChange={setUserPoints}
          />
        );
      case 'dosage':
        return <DosageGuide onBack={handleBack} />;
      case 'community':
        return <CommunityHub onBack={handleBack} userPoints={userPoints} />;
      default:
        return (
          <LandingPage
            onNavigate={(section) => {
              if (section === 'order') {
                handleNavigate('order');
              } else if (section === 'rescue') {
                handleNavigate('rescue');
              } else if (section === 'community') {
                handleNavigate('community');
              } else {
                handleNavigate(section);
              }
            }}
          />
        );
    }
  };

  return (
    <div className="min-h-screen">
      {renderSection()}

      {currentSection !== 'landing' && (
        <div className="fixed bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-auto z-40">
          <div className="bg-white rounded-full shadow-2xl p-2 flex space-x-2 md:space-x-4">
            <button
              onClick={() => handleNavigate('emergency')}
              className={`flex-1 md:w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentSection === 'emergency'
                  ? 'bg-[#E63946] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Emergency"
            >
              <span className="text-lg">🚨</span>
            </button>
            <button
              onClick={() => handleNavigate('order')}
              className={`flex-1 md:w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentSection === 'order'
                  ? 'bg-[#2A9D8F] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Order Medicines"
            >
              <span className="text-lg">💊</span>
            </button>
            <button
              onClick={() => handleNavigate('rescue')}
              className={`flex-1 md:w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentSection === 'rescue'
                  ? 'bg-[#2A9D8F] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Rescue Network"
            >
              <span className="text-lg">♻️</span>
            </button>
            <button
              onClick={() => handleNavigate('dosage')}
              className={`flex-1 md:w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentSection === 'dosage'
                  ? 'bg-[#005A9C] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="When to Take"
            >
              <span className="text-lg">⏰</span>
            </button>
            <button
              onClick={() => handleNavigate('community')}
              className={`flex-1 md:w-12 h-12 rounded-full flex items-center justify-center transition-all ${
                currentSection === 'community'
                  ? 'bg-[#005A9C] text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title="Community"
            >
              <span className="text-lg">🌍</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
