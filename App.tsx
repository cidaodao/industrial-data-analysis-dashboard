
import React, { useState, useEffect } from 'react';
import LaserParticleDashboard from './components/LaserParticleDashboard';
import SynthesisDashboard from './components/SynthesisDashboard';
import ModelDashboard from './components/ModelDashboard';
import { Activity, Beaker, PieChart, Menu, ChevronLeft, ChevronRight, Cpu, Wifi, ShieldCheck } from 'lucide-react';

enum View {
  LASER_PARTICLE = 'LASER_PARTICLE',
  SYNTHESIS = 'SYNTHESIS',
  MODEL = 'MODEL'
}

const ViewTitles: Record<View, string> = {
  [View.LASER_PARTICLE]: '粒度分析系统',
  [View.SYNTHESIS]: '合成工况系统',
  [View.MODEL]: '定量关系模型展示'
};

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.LASER_PARTICLE);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [time, setTime] = useState(new Date().toLocaleTimeString());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date().toLocaleTimeString()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar Navigation */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 bg-slate-900/80 backdrop-blur-md border-r border-slate-800 transform transition-all duration-300 ease-in-out 
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} 
          md:relative md:translate-x-0 
          ${isCollapsed ? 'md:w-20' : 'md:w-64'}`}
      >
        <div className={`p-6 flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
          <h1 className={`font-bold tracking-tighter text-cyan-400 flex items-center gap-2 transition-all duration-300 overflow-hidden ${isCollapsed ? 'w-8' : 'w-auto'}`}>
            <Activity className="w-7 h-7 flex-shrink-0 animate-pulse" />
            {!isCollapsed && <span className="whitespace-nowrap text-xl font-digital uppercase tracking-widest">IND-SYS</span>}
          </h1>
          
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex p-1.5 rounded bg-slate-800 text-slate-400 hover:text-cyan-400 hover:bg-slate-700 transition-colors border border-slate-700"
            title={isCollapsed ? "展开" : "折叠"}
          >
            {isCollapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          </button>
        </div>
        
        <nav className="mt-4 px-3 space-y-2">
          <NavItem 
            active={currentView === View.LASER_PARTICLE} 
            onClick={() => { setCurrentView(View.LASER_PARTICLE); setIsSidebarOpen(false); }}
            icon={<PieChart size={20} />}
            label="粒度分析系统"
            isCollapsed={isCollapsed}
          />
          <NavItem 
            active={currentView === View.SYNTHESIS} 
            onClick={() => { setCurrentView(View.SYNTHESIS); setIsSidebarOpen(false); }}
            icon={<Beaker size={20} />}
            label="合成工况系统"
            isCollapsed={isCollapsed}
          />
          <NavItem 
            active={currentView === View.MODEL} 
            onClick={() => { setCurrentView(View.MODEL); setIsSidebarOpen(false); }}
            icon={<Activity size={20} />}
            label="定量关系模型"
            isCollapsed={isCollapsed}
          />
        </nav>

        <div className={`absolute bottom-0 left-0 w-full p-4 border-t border-slate-800 transition-all ${isCollapsed ? 'flex justify-center' : ''}`}>
          <div className="flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-sm border border-cyan-500/30 bg-cyan-900/20 flex-shrink-0 flex items-center justify-center text-cyan-400 font-bold text-xs font-digital">
              OP-01
            </div>
            {!isCollapsed && (
              <div className="whitespace-nowrap">
                <p className="text-xs font-bold text-slate-200 uppercase tracking-tighter">System Admin</p>
                <div className="flex items-center gap-1">
                   <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
                   <p className="text-[10px] text-slate-500 font-mono">ENCRYPTED_LINK</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-h-screen relative overflow-y-auto bg-[radial-gradient(circle_at_50%_0%,rgba(15,23,42,1)_0%,rgba(2,6,23,1)_100%)]">
        
        {/* Header HUD Design */}
        <div className="w-full pt-6 pb-2 px-6 flex flex-col items-center justify-center relative select-none">
          {/* Decorative Top Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />
          
          <div className="relative flex items-center justify-between w-full max-w-[1400px]">
            {/* Left Technical Info */}
            <div className="hidden lg:flex flex-col gap-1 items-start w-1/4">
               <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono tracking-tighter uppercase">
                 <Cpu size={10} className="text-cyan-500" />
                 <span>Processor: Active</span>
                 <span className="text-cyan-900">|</span>
                 <Wifi size={10} className="text-green-500" />
                 <span>LNK: 4.8Gbps</span>
               </div>
               <div className="h-0.5 w-full bg-slate-800/50 rounded-full overflow-hidden">
                 <div className="h-full bg-cyan-500/30 w-1/3 animate-[loading_4s_ease-in-out_infinite]" />
               </div>
            </div>

            {/* Central Main Title Block */}
            <div className="flex flex-col items-center justify-center relative z-10 mx-auto px-10 group">
              {/* Futuristic Frame Background */}
              <div className="absolute -inset-x-12 -inset-y-4 pointer-events-none">
                <svg className="w-full h-full text-cyan-500/10 fill-current" viewBox="0 0 400 60" preserveAspectRatio="none">
                   <path d="M0,10 L30,0 L370,0 L400,10 L400,50 L370,60 L30,60 L0,50 Z" />
                </svg>
                {/* Scanning line animation */}
                <div className="absolute inset-x-0 h-[1px] bg-cyan-400/40 shadow-[0_0_15px_rgba(34,211,238,0.5)] animate-[scan_3s_linear_infinite]" />
              </div>

              <div className="flex items-center gap-3">
                 <div className="h-px w-6 bg-cyan-500/30 hidden md:block" />
                 <span className="text-[10px] font-digital text-cyan-500 tracking-[0.4em] uppercase opacity-70 group-hover:opacity-100 transition-opacity">Command Terminal</span>
                 <div className="h-px w-6 bg-cyan-500/30 hidden md:block" />
              </div>

              <h1 className="text-xl md:text-3xl lg:text-4xl font-digital font-bold tracking-[0.2em] text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.2)] animate-in fade-in slide-in-from-top-4 duration-700 mt-1">
                {ViewTitles[currentView]}
              </h1>

              <div className="mt-1 flex items-center justify-center gap-2">
                <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />
                <div className="w-1.5 h-1.5 rounded-full border border-cyan-400 group-hover:bg-cyan-400 transition-all duration-500" />
                <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent via-cyan-500/40 to-transparent" />
              </div>
            </div>

            {/* Right Technical Info */}
            <div className="hidden lg:flex flex-col gap-1 items-end w-1/4">
               <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono tracking-tighter uppercase">
                 <ShieldCheck size={10} className="text-blue-500" />
                 <span>Security: AES-256</span>
                 <span className="text-cyan-900">|</span>
                 <span className="text-slate-400 font-digital">{time}</span>
               </div>
               <div className="h-0.5 w-32 bg-slate-800/50 rounded-full overflow-hidden flex justify-end">
                 <div className="h-full bg-cyan-500/30 w-1/2 animate-[loading_6s_ease-in-out_infinite_reverse]" />
               </div>
            </div>
          </div>
        </div>

        {/* Content Views */}
        <div className="flex-1 p-4 md:p-6 lg:p-6 pt-0 max-w-[1920px] mx-auto w-full">
          <ViewTransition currentView={currentView} />
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <style>{`
        @keyframes scan {
          0% { top: -10%; opacity: 0; }
          10% { opacity: 0.8; }
          90% { opacity: 0.8; }
          100% { top: 110%; opacity: 0; }
        }
        @keyframes loading {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(300%); }
        }
      `}</style>
    </div>
  );
};

interface NavItemProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
  isCollapsed: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ active, onClick, icon, label, isCollapsed }) => (
  <button
    onClick={onClick}
    title={isCollapsed ? label : undefined}
    className={`w-full flex items-center px-4 py-3 rounded transition-all duration-200 group relative border ${
      isCollapsed ? 'justify-center px-0' : 'gap-3'
    } ${
      active 
        ? 'bg-cyan-600/10 text-cyan-400 border-cyan-500/30 shadow-[inset_0_0_10px_rgba(34,211,238,0.1)]' 
        : 'text-slate-500 border-transparent hover:bg-slate-800 hover:text-slate-200 hover:border-slate-700'
    }`}
  >
    <span className={`${active ? 'text-cyan-400' : 'group-hover:text-cyan-300'} transition-transform duration-200`}>
      {icon}
    </span>
    
    {!isCollapsed && (
      <>
        <span className="font-bold text-xs uppercase tracking-widest whitespace-nowrap overflow-hidden">{label}</span>
        {active && <div className="ml-auto w-1 h-3 bg-cyan-400 glow-cyan flex-shrink-0" />}
      </>
    )}

    {/* indicator for active state in collapsed mode */}
    {isCollapsed && active && (
      <div className="absolute left-0 w-1 h-6 bg-cyan-500 shadow-[0_0_10px_rgba(34,211,238,0.5)]" />
    )}
  </button>
);

const ViewTransition: React.FC<{ currentView: View }> = ({ currentView }) => {
  switch (currentView) {
    case View.LASER_PARTICLE:
      return <LaserParticleDashboard key="laser" />;
    case View.SYNTHESIS:
      return <SynthesisDashboard key="synthesis" />;
    case View.MODEL:
      return <ModelDashboard key="model" />;
    default:
      return <LaserParticleDashboard />;
  }
};

export default App;
