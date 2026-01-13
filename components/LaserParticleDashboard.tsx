
import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Panel, MetricCard } from './CommonComponents';
import { PARTICLE_TREND_DATA, MICROSCOPE_IMAGE, MORPHOLOGY_IMAGE } from '../data/constants';

const mappedTrendData = PARTICLE_TREND_DATA.map(item => ({
  time: item["时间"],
  d10: item["D10"],
  d50: item["D50"],
  d90: item["D90"],
  large: (item["D90"] / 8) * 100,
  small: (item["D10"] / 2) * 100
}));

const LaserParticleDashboard: React.FC = () => {
  return (
    <div className="grid grid-cols-12 gap-4 h-full animate-in fade-in duration-500">
      {/* Left Column - Metrics & Image Analysis */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
        <Panel title="粒度" className="flex-none">
          <div className="grid grid-cols-1 gap-2 pt-1">
            <MetricCard label="D10" value="0.53" unit="μm" color="text-cyan-400" />
            <MetricCard label="D50" value="1.83" unit="μm" color="text-green-400" />
            <MetricCard label="D90" value="3.75" unit="μm" color="text-yellow-400" />
          </div>
        </Panel>

        <Panel title="图像粒度" className="flex-none">
          <div className="rounded border border-slate-700 overflow-hidden bg-slate-900/50 h-32 flex items-center justify-center relative">
             <img src={MICROSCOPE_IMAGE} alt="Particle Image" className="object-cover w-full h-full contrast-125 brightness-110" />
             <div className="absolute inset-0 bg-cyan-500/5 pointer-events-none" />
             <div className="absolute bottom-1 right-1 px-1.5 py-0.5 bg-slate-900/80 text-[8px] text-slate-400 font-bold rounded">BATCH: 12-11</div>
          </div>
        </Panel>

        <Panel title="图像属性" className="flex-1">
          <div className="grid grid-cols-1 gap-2 text-[0.7rem] pt-1">
            <AttributeRow label="最大粒径" value="6.07 μm" />
            <AttributeRow label="平均粒径" value="2.43 μm" />
            <AttributeRow label="大颗粒占比" value="12.4%" highlight />
            <AttributeRow label="小颗粒占比" value="8.5%" />
          </div>
        </Panel>
      </div>

      {/* Center Column - Trends */}
      <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
        <Panel title="粒径趋势" className="flex-1 min-h-[250px]">
          <div className="h-full w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mappedTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} unit="μm" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', padding: '6px' }}
                  itemStyle={{ fontSize: '11px', padding: '0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
                <Line type="monotone" dataKey="d10" name="D10" stroke="#22d3ee" strokeWidth={2} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="d50" name="D50" stroke="#4ade80" strokeWidth={2} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="d90" name="D90" stroke="#facc15" strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>

        <Panel title="颗粒占比趋势" className="flex-1 min-h-[250px]">
          <div className="h-full w-full pt-1">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={mappedTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={10} />
                <YAxis stroke="#64748b" fontSize={10} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155', padding: '6px' }}
                  itemStyle={{ fontSize: '11px', padding: '0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '10px', paddingTop: '5px' }} />
                <Line type="monotone" dataKey="large" name="大颗粒占比" stroke="#3b82f6" strokeWidth={2} dot={{ r: 2 }} />
                <Line type="monotone" dataKey="small" name="小颗粒占比" stroke="#10b981" strokeWidth={2} dot={{ r: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Panel>
      </div>

      {/* Right Column - Morphology & Dimensions */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
        <Panel title="图像形貌" className="h-40">
          <div className="rounded border border-slate-700 overflow-hidden bg-slate-900/50 h-full relative">
             <img src={MORPHOLOGY_IMAGE} alt="Morphology Analysis" className="object-cover w-full h-full grayscale hover:grayscale-0 transition-all duration-500" />
             <div className="absolute top-1.5 right-1.5 px-1.5 py-0.5 bg-slate-800/80 text-[8px] text-slate-300 font-bold rounded uppercase">STATIC ANALYSIS</div>
          </div>
        </Panel>

        <Panel title="图像尺寸" className="flex-none">
          <div className="grid grid-cols-1 gap-2 pt-1">
            <MetricCard label="长度" value="5.41" unit="mm" color="text-indigo-400" />
            <MetricCard label="宽度" value="64.99" unit="mm" color="text-blue-400" />
          </div>
        </Panel>

        <Panel title="图像外形" className="flex-1">
          <div className="space-y-3 pt-1">
            <div className="flex justify-between items-center bg-slate-800/30 p-2.5 rounded border border-slate-700/30">
              <span className="text-[0.65rem] text-slate-400 font-semibold uppercase tracking-wider">主要形状</span>
              <span className="bg-cyan-500/10 text-cyan-400 px-2 py-0.5 rounded-full text-[0.65rem] font-bold border border-cyan-500/20">圆形</span>
            </div>
            <MetricCard label="长度比" value="34.34" unit="" color="text-purple-400" />
            <MetricCard label="圆形度" value="26.26" unit="" color="text-teal-400" />
          </div>
        </Panel>
      </div>
    </div>
  );
};

const AttributeRow: React.FC<{ label: string; value: string; highlight?: boolean }> = ({ label, value, highlight }) => (
  <div className={`flex justify-between border-b border-slate-800/50 pb-1.5 ${highlight ? 'text-cyan-400' : 'text-slate-300'}`}>
    <span className="text-slate-500 font-medium">{label}</span>
    <span className="font-digital font-bold tracking-wider">{value}</span>
  </div>
);

export default LaserParticleDashboard;
