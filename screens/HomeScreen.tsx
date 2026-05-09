import React, { useEffect, useState } from 'react';
import { UserProfile, DailyStats, DailyInsight } from '../types';
import { loadDailyInsight, saveDailyInsight, getWeeklyStats } from '../services/storageService';
import { generateDailyCoachInsight } from '../services/aiService';
import { BrainCircuit, ArrowRight, Play, Bell } from 'lucide-react';

interface Props {
  user: UserProfile;
  stats: DailyStats;
  onNavigate: (screen: any) => void;
  refreshStats: () => void;
}

export const HomeScreen: React.FC<Props> = ({ user, stats, onNavigate, refreshStats }) => {
  const [insight, setInsight] = useState<DailyInsight | null>(null);
  const [generatingAI, setGeneratingAI] = useState(false);

  useEffect(() => {
    const existingInsight = loadDailyInsight();
    setInsight(existingInsight);
  }, []);

  const handleGenerateInsight = async () => {
    setGeneratingAI(true);
    const weekly = getWeeklyStats();
    const prevStats = weekly.length > 1 ? weekly[1] : null; 
    const newInsight = await generateDailyCoachInsight(user, prevStats);
    setInsight(newInsight);
    saveDailyInsight(newInsight);
    setGeneratingAI(false);
  };

  // Safe defaults if data is missing
  const score = Math.round(stats.score || 50);
  const steps = stats.steps || 0;
  const stepsGoal = 10000;
  const stepsPct = Math.min(100, Math.round((steps / stepsGoal) * 100));
  
  // Calculate a "Calories" approximation based on steps + workouts (Rough estimate)
  const calories = Math.round((steps * 0.04) + (stats.workoutsCompleted * 250) + 1200); // BMR + Activity

  return (
    <div className="flex flex-col h-full bg-background-dark text-white font-display overflow-hidden">
      
      {/* Header */}
      <div className="sticky top-0 z-10 flex items-center justify-between p-6 pb-2 bg-background-dark/80 backdrop-blur-md">
        <div className="flex items-center gap-3">
            <div className="relative">
                <div className="w-10 h-10 rounded-full border-2 border-primary overflow-hidden">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt="profile" className="w-full h-full object-cover" />
                </div>
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background-dark"></div>
            </div>
            <h2 className="text-lg font-bold tracking-tight hidden dark:block">FitOs</h2>
        </div>
        <button className="relative flex items-center justify-center w-10 h-10 rounded-full bg-transparent hover:bg-surface-dark transition-colors text-white">
            <Bell size={24} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full"></span>
        </button>
      </div>

      {/* Scrollable Content */}
      <main className="flex-1 overflow-y-auto no-scrollbar pb-32">
        
        {/* Greeting */}
        <div className="px-6 pt-4 pb-2">
            <h1 className="text-3xl font-bold leading-tight">Good Morning,<br/><span className="text-gradient-gold">{user.name.split(' ')[0]}.</span></h1>
        </div>

        {/* AI Insight Card */}
        <div className="p-6 pt-4">
            <div className="relative overflow-hidden rounded-2xl bg-surface-dark border border-gray-800 p-1 shadow-glow group">
                {/* Background accent */}
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-primary/10 blur-3xl"></div>
                
                <div className="relative flex flex-col gap-4 p-5">
                    <div className="flex items-center gap-2 text-primary font-semibold text-sm uppercase tracking-wider">
                        <BrainCircuit size={18} />
                        AI Coach Insight
                    </div>
                    
                    {insight ? (
                         <div className="space-y-2">
                            <p className="text-2xl font-bold leading-tight">
                                {insight.vibe}
                            </p>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {insight.workoutTip}
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-2">
                             <p className="text-2xl font-bold leading-tight">
                                Your vitality score is <span className="text-primary">{score}%</span>.
                            </p>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                Tap below to generate your daily AI briefing based on yesterday's performance.
                            </p>
                        </div>
                    )}

                    <button 
                        onClick={handleGenerateInsight}
                        disabled={generatingAI}
                        className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 px-4 text-sm font-bold text-black transition-transform active:scale-95 disabled:opacity-70"
                    >
                        {generatingAI ? "Analyzing..." : "Sync Coach"}
                        {!generatingAI && <ArrowRight size={16} />}
                    </button>
                </div>
            </div>
        </div>

        {/* Daily Biometrics (Rings) */}
        <div className="px-6 pb-2">
            <h2 className="text-lg font-bold mb-4">Daily Biometrics</h2>
            <div className="grid grid-cols-3 gap-3">
                
                {/* Movement */}
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface-dark border border-gray-800 p-4">
                    <div className="relative w-16 h-16">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path className="text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                            <path className="text-primary drop-shadow-[0_0_2px_rgba(238,199,43,0.8)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${stepsPct}, 100`} strokeLinecap="round" strokeWidth="3"></path>
                        </svg>
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-[10px] font-bold text-primary">STEPS</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-medium">Movement</p>
                        <p className="text-lg font-bold text-white">{stepsPct}%</p>
                    </div>
                </div>

                {/* Calories */}
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface-dark border border-gray-800 p-4">
                    <div className="relative w-16 h-16">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path className="text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                            <path className="text-orange-500 drop-shadow-[0_0_2px_rgba(249,115,22,0.8)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray="60, 100" strokeLinecap="round" strokeWidth="3"></path>
                        </svg>
                         <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-[10px] font-bold text-orange-500">KCALS</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-medium">Energy</p>
                        <p className="text-lg font-bold text-white">{calories}</p>
                    </div>
                </div>

                {/* Heart / Score */}
                <div className="flex flex-col items-center justify-center gap-3 rounded-2xl bg-surface-dark border border-gray-800 p-4">
                    <div className="relative w-16 h-16">
                        <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                            <path className="text-gray-700" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3"></path>
                            <path className="text-red-500 drop-shadow-[0_0_2px_rgba(239,68,68,0.8)]" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeDasharray={`${score}, 100`} strokeLinecap="round" strokeWidth="3"></path>
                        </svg>
                         <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-[10px] font-bold text-red-500">SCORE</span>
                        </div>
                    </div>
                    <div className="text-center">
                        <p className="text-xs text-gray-400 font-medium">Vitality</p>
                        <p className="text-lg font-bold text-white">{score}<span className="text-xs font-normal ml-0.5 text-gray-500">%</span></p>
                    </div>
                </div>

            </div>
        </div>

        {/* Recommended Workout */}
        <div className="px-6 py-6" onClick={() => onNavigate('workouts')}>
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold">Recommended for You</h2>
                <button className="text-primary text-sm font-medium">See All</button>
            </div>
            
            <div className="relative w-full h-64 rounded-2xl overflow-hidden group shadow-lg cursor-pointer">
                {/* Image Background */}
                <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105" 
                    style={{ backgroundImage: `url(https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop)` }}
                ></div>
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
                
                {/* Content */}
                <div className="absolute bottom-0 left-0 w-full p-5">
                    <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-primary text-black uppercase tracking-wide">Advanced</span>
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-white/20 text-white backdrop-blur-sm uppercase tracking-wide">25 Min</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-1">Morning Glow Up</h3>
                    <p className="text-gray-300 text-sm mb-4">Focus on explosive movements and cardio capacity.</p>
                    
                    <div className="flex items-center justify-between">
                         {/* Fake participants for social proof */}
                        <div className="flex -space-x-2">
                             <div className="w-8 h-8 rounded-full border border-black bg-gray-300 bg-cover" style={{backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=Felix)`}}></div>
                             <div className="w-8 h-8 rounded-full border border-black bg-gray-400 bg-cover" style={{backgroundImage: `url(https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka)`}}></div>
                             <div className="flex items-center justify-center w-8 h-8 rounded-full border border-black bg-surface-dark text-[10px] font-bold">+12</div>
                        </div>
                    </div>

                    {/* Play FAB */}
                    <button className="absolute bottom-5 right-5 w-14 h-14 flex items-center justify-center rounded-full bg-primary text-black shadow-[0_0_20px_rgba(238,199,43,0.5)] transition-transform active:scale-90 hover:scale-105">
                        <Play size={28} fill="currentColor" />
                    </button>
                </div>
            </div>
        </div>

      </main>
    </div>
  );
};