import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { ProductTraits, UserPreference } from '../types';

interface RadarVizProps {
  productTraits: ProductTraits;
  userTraits: UserPreference;
}

export const RadarViz: React.FC<RadarVizProps> = ({ productTraits, userTraits }) => {
  const data = [
    { subject: 'pH Level', A: userTraits.ph, B: productTraits.ph, fullMark: 14 },
    { subject: 'Chemicals', A: userTraits.chemical, B: productTraits.chemical, fullMark: 10 },
    { subject: 'Irritation', A: userTraits.irritation, B: productTraits.irritation, fullMark: 10 },
    { subject: 'Moisture', A: userTraits.moisture, B: productTraits.moisture, fullMark: 10 },
  ];

  return (
    <div className="w-full h-64 text-xs">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={data}>
          <PolarGrid stroke="#e2e8f0" />
          <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748b', fontSize: 10 }} />
          <PolarRadiusAxis angle={30} domain={[0, 14]} tick={false} axisLine={false} />
          <Radar
            name="내 선호도"
            dataKey="A"
            stroke="#14b8a6"
            strokeWidth={2}
            fill="#14b8a6"
            fillOpacity={0.1}
          />
          <Radar
            name="제품 특성"
            dataKey="B"
            stroke="#6366f1"
            strokeWidth={2}
            fill="#6366f1"
            fillOpacity={0.3}
          />
          <Legend />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};