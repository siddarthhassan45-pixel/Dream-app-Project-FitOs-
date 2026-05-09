import React from 'react';
import { ScreenName } from '../types';
import { Home, Dumbbell, BarChart2, User, Activity } from 'lucide-react';

interface Props {
  current: ScreenName;
  onNavigate: (screen: ScreenName) => void;
}

export const Navbar: React.FC<Props> = ({ current, onNavigate }) => {
  const navItems: { id: ScreenName; label: string; icon: any; }[] = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'workouts', label: 'Train', icon: Dumbbell },
    { id: 'meals', label: 'Diet', icon: Activity }, // Activity mapped to Diet/Meals for broad "Health" icon
    { id: 'stats', label: 'Stats', icon: BarChart2 },
  ];

  return (
    <div className="absolute bottom-0 w-full z-50 pointer-events-none">
      <nav className="w-full border-t border-white/5 bg-background-dark/90 backdrop-blur-xl pb-safe pointer-events-auto">
        <div className="flex h-20 items-center justify-around px-2 pb-2">
          {navItems.map((item) => {
            const isActive = current === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex flex-col items-center gap-1.5 p-2 transition-colors duration-300 ${isActive ? 'text-primary' : 'text-gray-500 hover:text-white'}`}
              >
                <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
                <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
              </button>
            );
          })}
        </div>
        {/* iOS Home Indicator Area Visual Mockup */}
        <div className="h-5 w-full bg-transparent flex justify-center items-start pt-1">
            <div className="w-32 h-1 bg-white/10 rounded-full"></div>
        </div>
      </nav>
    </div>
  );
};