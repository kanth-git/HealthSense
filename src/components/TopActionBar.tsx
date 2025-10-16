import { useState } from 'react';
import { AlertCircle, Pill, Users, Bell, HelpCircle } from 'lucide-react';

interface TopActionBarProps {
  currentPage: 'emergency' | 'medicines' | 'community' | 'dosage' | 'help';
  onNavigate: (page: 'emergency' | 'medicines' | 'community' | 'dosage' | 'help') => void;
}

const navigationItems = [
  {
    id: 'emergency',
    label: 'Emergency',
    icon: AlertCircle,
    theme: '#EF4444',
    hoverTheme: '#DC2626'
  },
  {
    id: 'medicines',
    label: 'Medicines',
    icon: Pill,
    theme: '#EC4899',
    hoverTheme: '#DB2777'
  },
  {
    id: 'community',
    label: 'Community',
    icon: Users,
    theme: '#10B981',
    hoverTheme: '#059669'
  },
  {
    id: 'dosage',
    label: 'Dosage',
    icon: Bell,
    theme: '#F59E0B',
    hoverTheme: '#D97706'
  },
  {
    id: 'help',
    label: 'Help',
    icon: HelpCircle,
    theme: '#3B82F6',
    hoverTheme: '#2563EB'
  }
];

export default function TopActionBar({ currentPage, onNavigate }: TopActionBarProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  // Add scroll listener to handle shadow effect
  if (typeof window !== 'undefined') {
    window.addEventListener('scroll', () => {
      setIsScrolled(window.scrollY > 0);
    });
  }

  return (
    <div
      className={`sticky top-16 z-40 w-full bg-white transition-shadow duration-200 ${
        isScrolled ? 'shadow-md' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-[56px] sm:h-[64px] flex items-center justify-between">
          {navigationItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as TopActionBarProps['currentPage'])}
              className={`group flex flex-col items-center justify-center py-2 px-3 sm:px-4 rounded-lg transition-all duration-200 hover:scale-105 hover:brightness-110 min-w-[64px] sm:min-w-[80px] ${
                currentPage === item.id
                  ? 'bg-opacity-15'
                  : 'hover:bg-opacity-5'
              }`}
              style={{
                backgroundColor: currentPage === item.id ? item.theme + '26' : 'transparent',
                color: currentPage === item.id ? item.theme : '#4B5563'
              }}
            >
              <item.icon 
                className="w-5 h-5 sm:w-6 sm:h-6 mb-1" 
                style={{
                  stroke: currentPage === item.id ? item.theme : '#4B5563'
                }}
              />
              <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}