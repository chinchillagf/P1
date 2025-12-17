import React from 'react';

interface InputSliderProps {
  label: string;
  description: string;
  value: number;
  onChange: (val: number) => void;
  minLabel?: string;
  maxLabel?: string;
  min?: number;
  max?: number;
}

export const InputSlider: React.FC<InputSliderProps> = ({ 
  label, 
  description, 
  value, 
  onChange,
  minLabel = "Low",
  maxLabel = "High",
  min = 0,
  max = 10
}) => {
  const mid = Math.round((min + max) / 2);

  return (
    <div className="mb-8 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-end mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-800">{label}</h3>
          <p className="text-sm text-slate-500 mt-1">{description}</p>
        </div>
        <div className="text-2xl font-bold text-teal-600 w-12 text-center">
          {value}
        </div>
      </div>
      
      <input
        type="range"
        min={min}
        max={max}
        step="1"
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value))}
        className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-teal-500"
      />
      
      <div className="flex justify-between text-xs text-slate-400 mt-2 font-medium uppercase tracking-wide">
        <span>{min} ({minLabel})</span>
        <span>{mid} (Medium)</span>
        <span>{max} ({maxLabel})</span>
      </div>
    </div>
  );
};