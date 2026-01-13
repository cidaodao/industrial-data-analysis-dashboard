
import React from 'react';

interface PanelProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  prefix?: string;
  suffix?: string;
}

export const Panel: React.FC<PanelProps> = ({ title, children, className = "", prefix, suffix }) => (
  <div className={`panel-bg neon-border rounded-lg p-3 flex flex-col ${className}`}>
    <div className="flex items-center justify-center gap-3 mb-3">
      {prefix && <span className="text-cyan-500 font-digital text-xs animate-pulse">{prefix}</span>}
      <h2 className="text-[0.8rem] font-bold tracking-[0.2em] text-cyan-100 uppercase text-center">{title}</h2>
      {suffix && <span className="text-cyan-500 font-digital text-xs animate-pulse">{suffix}</span>}
    </div>
    <div className="flex-1 overflow-hidden">
      {children}
    </div>
  </div>
);

interface MetricCardProps {
  label: string;
  value: string | number;
  unit: string;
  color: string;
  icon?: React.ReactNode;
}

export const MetricCard: React.FC<MetricCardProps> = ({ label, value, unit, color, icon }) => (
  <div className="group bg-slate-800/20 border border-slate-700/30 p-3 rounded hover:bg-slate-800/40 transition-all">
    <div className="flex justify-between items-start mb-1">
      <span className="text-[0.7rem] text-slate-400 font-semibold uppercase tracking-wider">{label}</span>
      <span className="text-slate-500 transition-colors group-hover:text-slate-300">{icon}</span>
    </div>
    <div className="flex items-baseline gap-1.5">
      <span className={`text-2xl font-bold font-digital ${color} group-hover:scale-105 transition-transform origin-left`}>
        {value}
      </span>
      <span className="text-xs text-slate-500 font-medium">{unit}</span>
    </div>
  </div>
);

export const SectionTitle: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex items-center gap-2 py-2 mb-3">
    <div className="w-1.5 h-6 bg-cyan-500 glow-cyan" />
    <h2 className="text-xl font-bold text-slate-100 tracking-tight">{children}</h2>
  </div>
);
