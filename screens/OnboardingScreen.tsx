import React, { useState, useEffect } from 'react';
import { UserProfile, FitnessLevel } from '../types';
import { Button } from '../components/Button';
import { Logo } from '../components/Logo';
import { saveUser, getTodayString } from '../services/storageService';
import { ArrowRight, Activity, Moon, Battery, CheckCircle2, Trees, Building2, Check, Zap, Cpu } from 'lucide-react';

interface Props {
  onComplete: () => void;
}

const GOAL_OPTIONS = [
    { id: 'Fat Loss', image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop' },
    { id: 'Muscle Gain', image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=400&auto=format&fit=crop' },
    { id: 'Better Sleep', image: 'https://images.unsplash.com/photo-1541781777621-af13943727dd?q=80&w=400&auto=format&fit=crop' },
    { id: 'Clear Skin', image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?q=80&w=400&auto=format&fit=crop' },
    { id: 'Reduce Stress', image: 'https://images.unsplash.com/photo-1499209974431-9dddcece7f88?q=80&w=400&auto=format&fit=crop' },
    { id: 'Better Diet', image: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=400&auto=format&fit=crop' },
    { id: 'Run 5k', image: 'https://images.unsplash.com/photo-1552674605-469523170273?q=80&w=400&auto=format&fit=crop' },
    { id: 'Just Move', image: 'https://images.unsplash.com/photo-1552072092-7f9b8d63efcb?q=80&w=400&auto=format&fit=crop' },
];

const BootSequence: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [lines, setLines] = useState<string[]>([]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const bootLines = [
      "INITIALIZING FITOS KERNEL v3.0...",
      "> CHECKING BIO-METRICS LINK... [OK]",
      "> ALLOCATING MEMORY [HABITS]... [OK]",
      "> OPTIMIZING DOPAMINE RECEPTORS...",
      "> CALIBRATING SENSORS...",
      "> ESTABLISHING NEURAL CONNECTION...",
      "SYSTEM READY."
    ];

    let lineIndex = 0;
    const lineInterval = setInterval(() => {
      if (lineIndex < bootLines.length) {
        setLines(prev => {
            const newLines = [...prev, bootLines[lineIndex]];
            return newLines.slice(-5); // Keep only last 5 lines to prevent overflow
        });
        lineIndex++;
      }
    }, 600);

    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          clearInterval(lineInterval);
          setTimeout(onFinish, 800);
          return 100;
        }
        // Non-linear loading speed for realism
        const increment = Math.random() > 0.7 ? 15 : 2;
        return Math.min(100, prev + increment);
      });
    }, 150);

    return () => {
        clearInterval(lineInterval);
        clearInterval(progressInterval);
    };
  }, [onFinish]);

  return (
    <div className="flex flex-col items-center justify-center h-full bg-black text-primary font-display p-8 relative overflow-hidden">
        {/* CRT Scanline Effect */}
        <div className="absolute inset-0 pointer-events-none z-10 opacity-20" 
             style={{ 
                 background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))',
                 backgroundSize: '100% 2px, 3px 100%' 
             }}></div>
        
        <div className="w-full max-w-xs space-y-3 mb-12 z-20 min-h-[160px]">
            {lines.map((line, i) => (
                <div key={i} className="text-xs font-mono tracking-widest uppercase opacity-90 animate-in fade-in slide-in-from-left-2 duration-300">
                    <span className="text-primary mr-2">➜</span>
                    <span className={i === lines.length - 1 ? "text-white text-shadow-glow" : "text-primary/70"}>{line}</span>
                </div>
            ))}
            <div className="w-2 h-4 bg-primary animate-pulse inline-block ml-4"></div>
        </div>

        <div className="w-full max-w-xs z-20">
            <div className="flex justify-between text-[10px] text-zinc-500 font-mono mb-2 tracking-widest">
                <span>LOADING ASSETS</span>
                <span>{progress}%</span>
            </div>
            <div className="w-full h-1 bg-zinc-900 rounded-full overflow-hidden">
                <div 
                    className="h-full bg-primary transition-all duration-300 ease-out shadow-[0_0_15px_rgba(238,199,43,0.8)]" 
                    style={{ width: `${progress}%` }}
                ></div>
            </div>
        </div>
        
        <div className="absolute bottom-8 text-[10px] text-zinc-700 font-mono">
            FitOs_BOOT_LOADER // BUILD 2024.12
        </div>
    </div>
  );
};

export const OnboardingScreen: React.FC<Props> = ({ onComplete }) => {
  const [bootComplete, setBootComplete] = useState(false);
  const [step, setStep] = useState(0); 
  const [formData, setFormData] = useState<Partial<UserProfile>>({
    goals: [],
    level: 1,
    xp: 0,
    joinedDate: getTodayString(),
    locationType: 'City', 
    lifestyle: { sleepType: 'No fixed routine', screenTime: '3-6h', waterIntake: 'Medium' }
  });

  const updateField = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const updateLifestyle = (key: string, value: any) => {
    setFormData(prev => ({ 
      ...prev, 
      lifestyle: { ...prev.lifestyle!, [key]: value } 
    }));
  };

  const toggleGoal = (goal: string) => {
    const current = formData.goals || [];
    if (current.includes(goal)) {
      updateField('goals', current.filter(g => g !== goal));
    } else {
      updateField('goals', [...current, goal]);
    }
  };

  const finishOnboarding = () => {
    if (formData.name) {
      saveUser(formData as UserProfile);
      onComplete();
    }
  };

  if (!bootComplete) {
      return <BootSequence onFinish={() => setBootComplete(true)} />;
  }

  // Step 0: Landing / Intro
  const renderStep0 = () => (
    <div className="flex flex-col items-center justify-center h-full text-center animate-in zoom-in-95 duration-1000">
      <div className="bg-black/40 backdrop-blur-md p-8 rounded-full border border-primary/20 shadow-glow mb-10 transform hover:scale-105 transition-transform duration-500 relative group">
        <div className="absolute inset-0 bg-primary/10 rounded-full blur-xl group-hover:blur-2xl transition-all"></div>
        <Logo size="xl" className="relative z-10" />
      </div>
      
      <h1 className="text-5xl font-black text-white mb-4 tracking-tighter drop-shadow-lg">
        Fit<span className="text-primary">Os</span>
      </h1>
      <p className="text-zinc-400 text-lg max-w-xs mx-auto font-medium drop-shadow-md mb-12 leading-relaxed">
        Upgrade your human hardware. <br/> 
        <span className="text-xs text-zinc-600 uppercase tracking-widest mt-2 block">System v1.0 Ready</span>
      </p>

      <Button onClick={() => setStep(1)} className="w-64 animate-pulse shadow-glow bg-primary hover:bg-white hover:text-black transition-colors">
        <Cpu size={20} className="mr-2" /> Initialize System 
      </Button>
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-500 flex flex-col items-center pt-4 text-center">
      <div className="w-full text-left space-y-2 mb-4">
        <h2 className="text-3xl font-black text-white drop-shadow-md">Identify Yourself</h2>
        <p className="text-zinc-400 font-medium">Create your user profile.</p>
      </div>
      
      <div className="space-y-4 w-full text-left">
        <div className="bg-surface-dark backdrop-blur-md p-6 rounded-[32px] border border-white/10 space-y-4">
            <div>
            <label className="block text-zinc-400 text-xs mb-2 font-bold ml-1 uppercase tracking-wider">Alias</label>
            <input 
                type="text" 
                className="w-full bg-black/50 border border-white/10 rounded-[20px] p-4 text-white focus:outline-none focus:border-primary transition-colors placeholder:text-zinc-700 font-bold"
                placeholder="Enter Name"
                value={formData.name || ''}
                onChange={e => updateField('name', e.target.value)}
                autoFocus
            />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-zinc-400 text-xs mb-2 font-bold ml-1 uppercase tracking-wider">Age</label>
                <input type="number" className="w-full bg-black/50 border border-white/10 rounded-[20px] p-4 text-white focus:border-primary focus:outline-none font-bold" 
                onChange={e => updateField('age', parseInt(e.target.value))} />
            </div>
            <div>
                <label className="block text-zinc-400 text-xs mb-2 font-bold ml-1 uppercase tracking-wider">Gender</label>
                <select className="w-full bg-black/50 border border-white/10 rounded-[20px] p-4 text-white focus:border-primary focus:outline-none appearance-none font-bold"
                onChange={e => updateField('gender', e.target.value)}>
                <option value="">Select</option>
                <option value="M">Male</option>
                <option value="F">Female</option>
                <option value="NB">Non-binary</option>
                </select>
            </div>
            </div>
        </div>

        <div>
          <label className="block text-zinc-400 text-xs mb-3 font-bold ml-1 uppercase tracking-wider">Environment</label>
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => updateField('locationType', 'Village')}
              className={`p-4 rounded-[24px] border flex flex-col items-center gap-2 transition-all backdrop-blur-md ${
                formData.locationType === 'Village' 
                ? 'border-primary bg-primary/10 text-primary shadow-glow ring-1 ring-primary' 
                : 'border-white/5 bg-surface-dark text-zinc-500 hover:bg-surface-dark/80'
              }`}
            >
              <Trees size={24} />
              <span className="font-bold text-sm">Rural</span>
            </button>
            <button
              onClick={() => updateField('locationType', 'City')}
              className={`p-4 rounded-[24px] border flex flex-col items-center gap-2 transition-all backdrop-blur-md ${
                formData.locationType === 'City' 
                ? 'border-blue-400 bg-blue-400/10 text-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.2)] ring-1 ring-blue-400' 
                : 'border-white/5 bg-surface-dark text-zinc-500 hover:bg-surface-dark/80'
              }`}
            >
              <Building2 size={24} />
              <span className="font-bold text-sm">Urban</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white drop-shadow-md">Set Targets 🎯</h1>
        <p className="text-zinc-400 font-medium">Configure your objectives.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 max-h-[50vh] overflow-y-auto no-scrollbar pb-2">
        {GOAL_OPTIONS.map(goal => {
           const isSelected = formData.goals?.includes(goal.id);
           return (
              <button
                key={goal.id}
                onClick={() => toggleGoal(goal.id)}
                className={`relative h-24 rounded-[24px] overflow-hidden group transition-all duration-300 border-2 ${
                  isSelected
                  ? 'border-primary shadow-glow scale-[1.02]'
                  : 'border-transparent opacity-60 hover:opacity-100 hover:scale-[1.02]'
                }`}
              >
                 {/* Image */}
                 <img src={goal.image} alt={goal.id} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0" />
                 
                 {/* Gradient Overlay */}
                 <div className={`absolute inset-0 transition-colors duration-300 ${isSelected ? 'bg-primary/20 mix-blend-overlay' : 'bg-black/60'}`} />
                 <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                 
                 {/* Content */}
                 <div className="absolute inset-0 p-3 flex flex-col justify-end items-start">
                    <div className="flex justify-between w-full items-end gap-2">
                       <span className={`font-bold text-xs leading-tight text-left drop-shadow-md ${isSelected ? 'text-white' : 'text-zinc-300'}`}>
                         {goal.id}
                       </span>
                       {isSelected && (
                         <div className="bg-primary text-black rounded-full p-0.5 animate-in zoom-in">
                            <Check size={12} strokeWidth={4} />
                         </div>
                       )}
                    </div>
                 </div>
              </button>
           );
        })}
      </div>
      
       <div className="bg-surface-dark backdrop-blur-md p-5 rounded-[24px] border border-white/10 mt-4">
          <label className="block text-zinc-400 text-xs mb-3 font-bold ml-1 uppercase tracking-wider">
            Current Level
          </label>
          <div className="flex flex-col gap-2">
            {[FitnessLevel.BEGINNER, FitnessLevel.INTERMEDIATE, FitnessLevel.ADVANCED].map(lvl => (
              <button
                key={lvl}
                onClick={() => updateField('fitnessLevel', lvl)}
                className={`w-full p-4 rounded-[16px] text-left text-sm font-bold transition-all flex justify-between items-center ${
                  formData.fitnessLevel === lvl 
                  ? 'bg-primary text-black shadow-lg' 
                  : 'bg-black/50 border border-white/5 text-zinc-500 hover:bg-black/70'
                }`}
              >
                {lvl}
                {formData.fitnessLevel === lvl && <CheckCircle2 size={16} />}
              </button>
            ))}
          </div>
        </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-6 animate-in slide-in-from-right-8 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-black text-white drop-shadow-md">Calibration ✨</h1>
        <p className="text-zinc-400 font-medium">Optimizing for your lifestyle.</p>
      </div>

      <div className="space-y-4">
        <div className="bg-surface-dark backdrop-blur-md p-5 rounded-[24px] border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-white font-bold">
            <Moon size={20} className="text-purple-400" /> Sleep Cycle
          </div>
          <div className="flex gap-2">
             {['Early Bird', 'Night Owl', 'Chaos'].map(opt => (
               <button key={opt} onClick={() => updateLifestyle('sleepType', opt)}
                 className={`flex-1 py-3 rounded-[16px] text-[10px] font-bold border transition-all ${formData.lifestyle?.sleepType === opt ? 'bg-purple-500 border-purple-500 text-white shadow-lg' : 'bg-black/50 border-white/5 text-zinc-500'}`}>
                 {opt}
               </button>
             ))}
          </div>
        </div>

        <div className="bg-surface-dark backdrop-blur-md p-5 rounded-[24px] border border-white/10">
          <div className="flex items-center gap-2 mb-4 text-white font-bold">
            <Activity size={20} className="text-blue-400" /> Digital Exposure
          </div>
          <div className="flex gap-2">
             {['<3h', '3-6h', '6h+'].map(opt => (
               <button key={opt} onClick={() => updateLifestyle('screenTime', opt)}
                 className={`flex-1 py-3 rounded-[16px] text-[10px] font-bold border transition-all ${formData.lifestyle?.screenTime === opt ? 'bg-blue-500 border-blue-500 text-white shadow-lg' : 'bg-black/50 border-white/5 text-zinc-500'}`}>
                 {opt}
               </button>
             ))}
          </div>
        </div>

        <div className="bg-surface-dark backdrop-blur-md p-5 rounded-[24px] border border-white/10">
           <div className="flex items-center gap-2 mb-4 text-white font-bold">
            <Zap size={20} className="text-primary" /> Power Output
          </div>
           <input type="range" className="w-full accent-primary h-2 bg-white/10 rounded-lg appearance-none cursor-pointer" min="1" max="10" />
           <div className="flex justify-between text-[10px] text-zinc-500 mt-2 font-bold uppercase tracking-wide">
             <span>Low Power</span>
             <span>Max Performance</span>
           </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full relative overflow-hidden bg-background-dark">
      {/* Background Video Layer */}
      <div className="absolute inset-0 z-0">
         <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="w-full h-full object-cover opacity-40 grayscale"
            src="https://assets.mixkit.co/videos/preview/mixkit-man-training-with-kettlebell-in-gym-30960-large.mp4"
         />
         {/* Cinematic overlay gradient */}
         <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-background-dark/90 to-background-dark"></div>
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#121212_100%)]"></div>
      </div>

      {/* Content Layer */}
      <div className="relative z-10 flex flex-col h-full p-6 pt-12">
        <div className="flex-1 overflow-y-auto no-scrollbar pb-4">
            {step === 0 && renderStep0()}
            {step === 1 && renderStep1()}
            {step === 2 && renderStep2()}
            {step === 3 && renderStep3()}
        </div>

        {step > 0 && (
            <div className="mt-4 pt-4 border-t border-white/10 animate-in slide-in-from-bottom-4 duration-500">
            <Button 
                fullWidth 
                onClick={() => step < 3 ? setStep(step + 1) : finishOnboarding()}
                disabled={step === 1 && !formData.name}
                className="backdrop-blur-xl bg-primary hover:bg-white hover:text-black shadow-glow"
            >
                {step === 3 ? "Install OS 🚀" : "Next Step"}
            </Button>
            </div>
        )}
      </div>
    </div>
  );
};