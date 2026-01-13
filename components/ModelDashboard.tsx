
import React, { useState, useEffect, useRef } from 'react';
import Plotly from 'plotly.js-dist-min';
import { Panel } from './CommonComponents';
import { Settings2, Sigma, LayoutGrid, Layers, Target, Sliders, BarChart3, Calculator } from 'lucide-react';
import { predictD50, predictCircularity, predictParticleThickness } from '../models/d50Model';

type ModelCase = 'PH_NH3' | 'PH_RPM' | 'NH3_RPM';
type TargetMetric = 'D50' | 'CIRCULARITY' | 'THICKNESS';

const ModelDashboard: React.FC = () => {
  const [activeCase, setActiveCase] = useState<ModelCase>('PH_NH3');
  const [activeMetric, setActiveMetric] = useState<TargetMetric>('D50');
  
  // Manual prediction inputs
  const [manualPH, setManualPH] = useState(9.7);
  const [manualNH3, setManualNH3] = useState(3.0);
  const [manualRPM, setManualRPM] = useState(1000);
  
  // 3D Plot fixed value (synced with manual inputs based on activeCase)
  const [fixedValue, setFixedValue] = useState(1000); 
  const plotRef = useRef<HTMLDivElement>(null);

  // Axis ranges based on industrial constraints
  const ranges = {
    pH: { min: 9.0, max: 11.0, count: 40 },
    nh3: { min: 0.1, max: 6.0, count: 40 },
    rpm: { min: 100, max: 1000, count: 40 },
  };

  const getMetricLabel = () => {
    switch (activeMetric) {
      case 'D50': return 'D50 (μm)';
      case 'CIRCULARITY': return '圆形度';
      case 'THICKNESS': return '一次颗粒厚度 (nm)';
    }
  };

  const getAxisLabels = () => {
    const zLabel = getMetricLabel();
    switch (activeCase) {
      case 'PH_NH3': return { x: 'pH 值', y: '氨浓度 (g/L)', z: zLabel, fixed: '搅拌转速', unit: 'RPM', key: 'rpm' };
      case 'PH_RPM': return { x: 'pH 值', y: '搅拌转速 (RPM)', z: zLabel, fixed: '氨浓度', unit: 'g/L', key: 'nh3' };
      case 'NH3_RPM': return { x: '氨浓度 (g/L)', y: '搅拌转速 (RPM)', z: zLabel, fixed: 'pH 值', unit: '', key: 'pH' };
    }
  };

  const labels = getAxisLabels();

  // Handle syncing manual inputs with the 3D plot's fixed value slider
  useEffect(() => {
    if (activeCase === 'PH_NH3') setFixedValue(manualRPM);
    else if (activeCase === 'PH_RPM') setFixedValue(manualNH3);
    else if (activeCase === 'NH3_RPM') setFixedValue(manualPH);
  }, [activeCase]);

  const updateFixedValueFromSlider = (val: number) => {
    setFixedValue(val);
    if (activeCase === 'PH_NH3') setManualRPM(val);
    else if (activeCase === 'PH_RPM') setManualNH3(val);
    else if (activeCase === 'NH3_RPM') setManualPH(val);
  };

  const calculateZ = (p: number, n: number, r: number) => {
    switch (activeMetric) {
      case 'D50': return predictD50({ pH: p, nh3: n, rpm: r });
      case 'CIRCULARITY': return predictCircularity({ pH: p, nh3: n, rpm: r });
      case 'THICKNESS': return predictParticleThickness({ pH: p, nh3: n, rpm: r });
    }
  };

  const currentPrediction = calculateZ(manualPH, manualNH3, manualRPM);

  useEffect(() => {
    if (!plotRef.current) return;

    let xValues: number[] = [];
    let yValues: number[] = [];
    let zValues: number[][] = [];

    const rx = activeCase === 'PH_NH3' ? ranges.pH : (activeCase === 'PH_RPM' ? ranges.pH : ranges.nh3);
    const ry = activeCase === 'PH_NH3' ? ranges.nh3 : (activeCase === 'PH_RPM' ? ranges.rpm : ranges.rpm);

    xValues = Array.from({ length: rx.count }, (_, i) => rx.min + (i * (rx.max - rx.min) / (rx.count - 1)));
    yValues = Array.from({ length: ry.count }, (_, i) => ry.min + (i * (ry.max - ry.min) / (ry.count - 1)));

    if (activeCase === 'PH_NH3') {
      zValues = xValues.map(p => yValues.map(n => calculateZ(p, n, fixedValue)));
    } else if (activeCase === 'PH_RPM') {
      zValues = xValues.map(p => yValues.map(r => calculateZ(p, fixedValue, r)));
    } else if (activeCase === 'NH3_RPM') {
      zValues = xValues.map(n => yValues.map(r => calculateZ(fixedValue, n, r)));
    }

    // Optimization: Using 'Portland' for thickness as it is bright and highly contrasting.
    const colorscale = activeMetric === 'D50' ? 'Viridis' : (activeMetric === 'CIRCULARITY' ? 'Plasma' : 'Portland');

    const data: any = [{
      z: zValues,
      x: xValues,
      y: yValues,
      type: 'surface',
      colorscale: colorscale,
      contours: {
        z: { show: true, usecolormap: true, highlightcolor: "#42f4f4", project: { z: true } }
      },
      // Higher ambient lighting to reduce dark pockets on the surface
      lighting: { 
        ambient: 0.85, 
        diffuse: 0.9, 
        roughness: 0.4, 
        specular: 0.1 
      },
    }];

    const layout: any = {
      paper_bgcolor: 'rgba(0,0,0,0)',
      plot_bgcolor: 'rgba(0,0,0,0)',
      scene: {
        // Grid lines made significantly more prominent with higher contrast color and width
        xaxis: { title: labels.x, color: '#cbd5e1', gridcolor: '#475569', gridwidth: 2, zeroline: false },
        yaxis: { title: labels.y, color: '#cbd5e1', gridcolor: '#475569', gridwidth: 2, zeroline: false },
        zaxis: { title: labels.z, color: '#cbd5e1', gridcolor: '#475569', gridwidth: 2, zeroline: false },
        camera: { eye: { x: 1.4, y: 1.4, z: 1.1 } }
      },
      margin: { l: 0, r: 0, b: 0, t: 0 },
      font: { family: 'Inter, sans-serif', color: '#94a3b8', size: 10 }
    };

    Plotly.newPlot(plotRef.current, data, layout, { responsive: true, displayModeBar: false });

    return () => {
      if (plotRef.current) Plotly.purge(plotRef.current);
    };
  }, [activeCase, fixedValue, activeMetric, labels.x, labels.y, labels.z]);

  return (
    <div className="grid grid-cols-12 gap-6 h-full animate-in zoom-in-95 duration-500 pb-4">
      
      {/* MAIN 3D PLOT AREA - 9/12 Column */}
      <div className="col-span-12 lg:col-span-9 flex flex-col gap-6">
        <Panel title={`${getMetricLabel()} 定量响应曲面模型`} className="h-[700px]">
          <div ref={plotRef} className="w-full h-full" />
        </Panel>
      </div>

      {/* INTEGRATED CONTROL SIDEBAR - 3/12 Column */}
      <div className="col-span-12 lg:col-span-3 flex flex-col gap-5 h-full overflow-y-auto pr-1">
        
        {/* Metric Selection Group */}
        <div className="panel-bg neon-border rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1 text-slate-300">
             <BarChart3 size={16} className="text-cyan-500" />
             <span className="text-[10px] font-bold uppercase tracking-widest">分析指标 (Z轴)</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <VerticalButton 
              active={activeMetric === 'D50'} 
              onClick={() => setActiveMetric('D50')} 
              label="D50 预测" 
              icon={<Target size={14} />} 
              activeColor="bg-cyan-500"
            />
            <VerticalButton 
              active={activeMetric === 'CIRCULARITY'} 
              onClick={() => setActiveMetric('CIRCULARITY')} 
              label="圆形度分析" 
              icon={<Target size={14} />} 
              activeColor="bg-purple-500"
            />
            <VerticalButton 
              active={activeMetric === 'THICKNESS'} 
              onClick={() => setActiveMetric('THICKNESS')} 
              label="一次颗粒厚度" 
              icon={<Target size={14} />} 
              activeColor="bg-sky-400"
            />
          </div>
        </div>

        {/* Case Selection Group */}
        <div className="panel-bg neon-border rounded-xl p-4 space-y-3">
          <div className="flex items-center gap-2 mb-1 text-slate-300">
             <Sliders size={16} className="text-cyan-500" />
             <span className="text-[10px] font-bold uppercase tracking-widest">变量组合 (X-Y轴)</span>
          </div>
          <div className="flex flex-col gap-1.5">
            <VerticalButton 
              active={activeCase === 'PH_NH3'} 
              onClick={() => setActiveCase('PH_NH3')} 
              label="pH - 氨浓度" 
              icon={<Layers size={14} />} 
            />
            <VerticalButton 
              active={activeCase === 'PH_RPM'} 
              onClick={() => setActiveCase('PH_RPM')} 
              label="pH - 转速" 
              icon={<LayoutGrid size={14} />} 
            />
            <VerticalButton 
              active={activeCase === 'NH3_RPM'} 
              onClick={() => setActiveCase('NH3_RPM')} 
              label="氨浓度 - 转速" 
              icon={<Sigma size={14} />} 
            />
          </div>
        </div>

        {/* Manual Parameter Entry & Prediction Result */}
        <div className="panel-bg neon-border rounded-xl p-4 flex flex-col gap-4">
          <div className="flex items-center gap-2 text-slate-300">
             <Calculator size={16} className="text-cyan-500" />
             <span className="text-[10px] font-bold uppercase tracking-widest">精准预测与调控</span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <InputGroup label="pH" value={manualPH} onChange={setManualPH} min={ranges.pH.min} max={ranges.pH.max} step={0.1} />
            <InputGroup label="NH3" value={manualNH3} onChange={setManualNH3} min={ranges.nh3.min} max={ranges.nh3.max} step={0.1} />
            <InputGroup label="RPM" value={manualRPM} onChange={setManualRPM} min={ranges.rpm.min} max={ranges.rpm.max} step={10} />
          </div>

          <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 flex flex-col items-center justify-center relative overflow-hidden group">
            <div className="absolute top-0 left-0 w-1 h-full bg-cyan-500 group-hover:bg-cyan-400 transition-colors" />
            <span className="text-[9px] text-slate-500 font-bold uppercase tracking-tighter mb-1">当前预测结果</span>
            <div className="flex items-baseline gap-1">
              <span className={`text-2xl font-digital font-bold tracking-widest ${activeMetric === 'D50' ? 'text-cyan-400' : activeMetric === 'CIRCULARITY' ? 'text-purple-400' : 'text-sky-300'}`}>
                {currentPrediction}
              </span>
              <span className="text-[10px] text-slate-500 font-bold">{activeMetric === 'D50' ? 'μm' : activeMetric === 'THICKNESS' ? 'nm' : ''}</span>
            </div>
          </div>

          <div className="space-y-4 pt-2">
            <div className="flex justify-between items-baseline">
              <span className="text-[10px] font-bold text-slate-500 uppercase">切片控制: {labels.fixed}</span>
              <span className="text-xs font-digital text-cyan-500 font-bold">{fixedValue} {labels.unit}</span>
            </div>
            <input 
              type="range" 
              min={activeCase === 'PH_NH3' ? ranges.rpm.min : (activeCase === 'PH_RPM' ? ranges.nh3.min : ranges.pH.min)} 
              max={activeCase === 'PH_NH3' ? ranges.rpm.max : (activeCase === 'PH_RPM' ? ranges.nh3.max : ranges.pH.max)} 
              step={activeCase === 'PH_NH3' ? 10 : 0.05}
              value={fixedValue} 
              onChange={(e) => updateFixedValueFromSlider(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 hover:accent-cyan-400 transition-all"
            />
          </div>
        </div>

        <div className="mt-auto pt-2">
          <div className="text-[10px] text-slate-500 leading-relaxed italic bg-slate-900/40 p-3 rounded border border-slate-800/30">
            * 已切换高对比度色彩映射，并增强三维空间网格线（加粗加亮），使曲面走势更易观测。
          </div>
        </div>

      </div>
    </div>
  );
};

const InputGroup: React.FC<{ label: string, value: number, onChange: (v: number) => void, min: number, max: number, step: number }> = ({ label, value, onChange, min, max, step }) => (
  <div className="flex flex-col gap-1">
    <label className="text-[9px] font-bold text-slate-500 uppercase tracking-tighter ml-1">{label}</label>
    <input 
      type="number" 
      value={value}
      min={min}
      max={max}
      step={step}
      onChange={(e) => onChange(parseFloat(e.target.value) || 0)}
      className="bg-slate-950 border border-slate-800 rounded p-1.5 text-xs text-center font-digital text-slate-200 focus:border-cyan-500/50 outline-none transition-colors"
    />
  </div>
);

const VerticalButton: React.FC<{ active: boolean, onClick: () => void, label: string, icon: React.ReactNode, activeColor?: string }> = ({ active, onClick, label, icon, activeColor = "bg-cyan-500" }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 py-2.5 px-3 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all border ${
      active 
        ? `${activeColor} text-slate-950 border-white/20 shadow-[0_0_15px_rgba(34,211,238,0.2)] scale-[1.01]` 
        : `bg-slate-800/20 text-slate-500 border-slate-700/50 hover:bg-slate-800/40 hover:text-slate-300`
    }`}
  >
    <span className={active ? 'text-slate-950' : 'text-cyan-600'}>{icon}</span>
    {label}
  </button>
);

export default ModelDashboard;
