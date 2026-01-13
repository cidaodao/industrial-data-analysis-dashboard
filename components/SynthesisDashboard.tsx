
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend, LabelList } from 'recharts';
import { Panel } from './CommonComponents';

// High-density mock data to match the industrial reference
const mockData = Array.from({ length: 20 }, (_, i) => ({
  time: `00:58:${(20 - i).toString().padStart(2, '0')}`,
  temp: 35 + Math.random() * 60,
  solid: 15 + Math.random() * 80,
  current: 20 + Math.random() * 75,
  alkali: 40 + Math.random() * 50,
  ammonia: 30 + Math.random() * 65,
  dopant: 10 + Math.random() * 85,
}));

const SynthesisDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-[calc(100vh-140px)] animate-in fade-in duration-700 pb-2">
      
      {/* LEFT COLUMN: Synthesis Environment + High Density Trends */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-3 h-full">
        <Panel title="合成环境" prefix=">>" className="flex-none">
          <div className="flex flex-col gap-3 py-1">
            <HudMetric icon="🌡️" label="环境温度" value="70.15" unit="℃" color="text-cyan-400" />
            <HudMetric icon="💧" label="系统 PH" value="27.27" unit="" color="text-cyan-400" />
            <HudMetric icon="📦" label="实时固含量" value="98.88" unit="g/L" color="text-cyan-400" />
          </div>
        </Panel>

        <Panel title="温度趋势" prefix=">>" className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData} margin={{ top: 20, right: 10, left: -30, bottom: 15 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#475569" fontSize={7} tick={{fill: '#475569'}} />
              <YAxis domain={[0, 110]} stroke="#475569" fontSize={8} tick={{fill: '#475569'}} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', fontSize: '10px' }} />
              <Line 
                type="monotone" 
                dataKey="temp" 
                stroke="#3b82f6" 
                strokeWidth={1.5} 
                dot={{ r: 2, fill: '#fff', stroke: '#3b82f6', strokeWidth: 1 }}
                activeDot={{ r: 4 }}
                animationDuration={1500}
              >
                <LabelList 
                  dataKey="temp" 
                  position="top" 
                  offset={6}
                  style={{ fill: '#94a3b8', fontSize: '7px', fontWeight: 'bold', pointerEvents: 'none' }} 
                  formatter={(v: number) => v.toFixed(2)} 
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="固含量趋势" prefix=">>" className="flex-1 min-h-0">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData} margin={{ top: 20, right: 10, left: -30, bottom: 15 }}>
              <CartesianGrid strokeDasharray="2 2" stroke="#1e293b" vertical={false} />
              <XAxis dataKey="time" stroke="#475569" fontSize={7} tick={{fill: '#475569'}} />
              <YAxis domain={[0, 110]} stroke="#475569" fontSize={8} tick={{fill: '#475569'}} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', fontSize: '10px' }} />
              <Line 
                type="monotone" 
                dataKey="solid" 
                stroke="#0ea5e9" 
                strokeWidth={1.5} 
                dot={{ r: 2, fill: '#fff', stroke: '#0ea5e9', strokeWidth: 1 }}
              >
                 <LabelList 
                  dataKey="solid" 
                  position="top" 
                  offset={6}
                  style={{ fill: '#94a3b8', fontSize: '7px', fontWeight: 'bold', pointerEvents: 'none' }} 
                  formatter={(v: number) => v.toFixed(2)} 
                />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      {/* CENTER COLUMN: Central Core Trends */}
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-3 h-full">
        <Panel title="电机趋势" prefix=">>" suffix="<<" className="flex-[4] min-h-0">
          <div className="flex justify-center items-center gap-2 mb-2">
            <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
            <span className="text-[10px] text-cyan-400 font-digital tracking-widest uppercase">搅拌速率-电流</span>
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData} margin={{ top: 10, right: 20, left: -10, bottom: 10 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#475569" fontSize={9} dy={5} tick={{fill: '#64748b'}} />
              <YAxis stroke="#475569" fontSize={9} tick={{fill: '#64748b'}} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', fontSize: '11px' }}
                cursor={{ stroke: '#22d3ee', strokeWidth: 1 }}
              />
              <Line 
                type="monotone" 
                dataKey="current" 
                stroke="#22d3ee" 
                strokeWidth={2.5} 
                dot={{ r: 3, fill: '#22d3ee', stroke: '#0f172a', strokeWidth: 1 }}
                activeDot={{ r: 5, strokeWidth: 0 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </Panel>

        <Panel title="进料趋势" prefix=">>" suffix="<<" className="flex-[5] min-h-0">
          <div className="flex justify-center gap-6 mb-3">
            <LegendItem color="#3b82f6" label="碱液流量" />
            <LegendItem color="#10b981" label="氨水流量" />
            <LegendItem color="#f59e0b" label="掺杂流量" />
          </div>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData} margin={{ top: 10, right: 20, left: -10, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
              <XAxis dataKey="time" stroke="#475569" fontSize={9} dy={10} tick={{fill: '#64748b'}} />
              <YAxis stroke="#475569" fontSize={9} tick={{fill: '#64748b'}} />
              <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', fontSize: '11px' }} />
              <Line type="monotone" dataKey="alkali" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey="ammonia" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} />
              <Line type="monotone" dataKey="dopant" stroke="#f59e0b" strokeWidth={2} dot={{ r: 2 }} />
            </LineChart>
          </ResponsiveContainer>
        </Panel>
      </div>

      {/* RIGHT COLUMN: Real-time Controller Parameters */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-3 h-full">
        <Panel title="硫酸盐控制" className="flex-1">
          <div className="flex flex-col justify-around h-full py-1">
            <HudMetric icon="⚡" label="流量设定" value="87.00" unit="L/min" color="text-slate-100" />
            <HudMetric icon="💠" label="进料浓度" value="48.32" unit="g/L" color="text-slate-100" />
          </div>
        </Panel>

        <Panel title="碱液控制" className="flex-1">
          <div className="flex flex-col justify-around h-full py-1">
            <HudMetric icon="🔋" label="实时流量" value="45.16" unit="L/min" color="text-slate-100" />
            <HudMetric icon="🧪" label="检测浓度" value="30.76" unit="g/L" color="text-slate-100" />
          </div>
        </Panel>

        <Panel title="氨水 / 掺杂系统" className="flex-[1.5]">
          <div className="flex flex-col justify-between h-full py-1 space-y-2">
            <HudMetric icon="🌀" label="氨水流量" value="93.79" unit="L/min" color="text-cyan-400" />
            <HudMetric icon="✨" label="氨水浓度" value="81.81" unit="g/L" color="text-cyan-400" />
            <div className="h-px bg-slate-800/60 mx-2" />
            <HudMetric icon="☄️" label="掺杂流量" value="62.05" unit="L/min" color="text-yellow-400" />
            <HudMetric icon="🛰️" label="掺杂浓度" value="56.84" unit="g/L" color="text-yellow-400" />
          </div>
        </Panel>
      </div>
    </div>
  );
};

// Specialized HUD Metric component matching the visual style of the reference image
const HudMetric: React.FC<{ icon: string, label: string, value: string, unit: string, color: string }> = ({ icon, label, value, unit, color }) => (
  <div className="flex items-center gap-3 group">
    <div className="relative w-10 h-10 flex items-center justify-center shrink-0">
      <div className="absolute inset-0 border border-cyan-500/30 rounded-full flex flex-col items-center justify-center p-1 overflow-hidden group-hover:border-cyan-400/60 transition-colors">
        <div className="w-full h-1/4 bg-cyan-500/10 mb-0.5" />
        <div className="w-full h-1/4 bg-cyan-500/30 mb-0.5 animate-pulse" />
        <div className="w-full h-1/4 bg-cyan-500/10" />
      </div>
      <span className="relative z-10 text-lg opacity-80 filter drop-shadow-[0_0_2px_rgba(255,255,255,0.3)]">{icon}</span>
    </div>
    <div className="flex items-baseline justify-between flex-1 border-b border-slate-800/80 pb-1 group-hover:border-slate-700 transition-colors">
      <span className="text-[10px] text-slate-400 font-semibold uppercase tracking-tight">{label}:</span>
      <span className={`text-sm font-digital font-bold ${color} tracking-wider`}>
        {value}<small className="text-[9px] ml-1 font-sans opacity-60 font-normal">{unit}</small>
      </span>
    </div>
  </div>
);

const LegendItem: React.FC<{ color: string, label: string }> = ({ color, label }) => (
  <div className="flex items-center gap-1.5 px-2 py-0.5 rounded border border-transparent hover:border-slate-800 hover:bg-slate-900/40 transition-all">
    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color, boxShadow: `0 0 5px ${color}66` }} />
    <span className="text-[9px] text-slate-300 font-bold uppercase tracking-tighter">{label}</span>
  </div>
);

export default SynthesisDashboard;
