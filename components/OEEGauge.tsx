import React from 'react';

interface OEEGaugeProps {
  value: number;
  label: string;
  size?: 'sm' | 'md' | 'lg';
}

const OEEGauge: React.FC<OEEGaugeProps> = ({ value, label, size = 'md' }) => {
  const radius = 35;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;
  
  // Color logic
  let colorClass = 'text-brand-blue';
  if (value < 70) colorClass = 'text-red-500';
  else if (value < 90) colorClass = 'text-yellow-500';
  else colorClass = 'text-green-500';

  const dim = size === 'sm' ? 80 : size === 'lg' ? 160 : 120;
  const stroke = size === 'sm' ? 4 : 8;

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        <svg width={dim} height={dim} className="transform -rotate-90">
          <circle
            cx={dim/2}
            cy={dim/2}
            r={radius}
            stroke="currentColor"
            strokeWidth={stroke}
            fill="transparent"
            className="text-industrial-700"
          />
          <circle
            cx={dim/2}
            cy={dim/2}
            r={radius}
            stroke="currentColor"
            strokeWidth={stroke}
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className={`${colorClass} transition-all duration-1000 ease-out`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className={`font-mono font-bold ${size === 'sm' ? 'text-sm' : 'text-xl'} text-white`}>
            {value}%
          </span>
        </div>
      </div>
      <span className="mt-2 text-xs uppercase tracking-wider text-industrial-400 font-semibold">{label}</span>
    </div>
  );
};

export default OEEGauge;
