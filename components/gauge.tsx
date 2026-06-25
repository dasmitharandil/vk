import React from 'react';

interface GaugeProps {
  value: number; // 0 to 100
  trend: number; // e.g., 7.5
  isPositive: boolean;
}

export function Gauge({ value, trend, isPositive }: GaugeProps) {
  // SVG properties for a semi-circle gauge
  const radius = 80;
  const strokeWidth = 18;
  const circumference = Math.PI * radius;
  // Limit value to 0-100
  const normalizedValue = Math.max(0, Math.min(100, value));
  const offset = circumference - (normalizedValue / 100) * circumference;

  return (
    <div className="relative w-full max-w-[220px] mx-auto mt-6 mb-2">
      <svg viewBox="0 0 200 120" className="w-full drop-shadow-sm">
        {/* Background track */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#f1f5f9" // Very light gray/blue
          strokeWidth={strokeWidth}
          strokeLinecap="round"
        />
        {/* Foreground track */}
        <path
          d="M 20 100 A 80 80 0 0 1 180 100"
          fill="none"
          stroke="#22c55e" // Tailwind green-500
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      
      {/* Center content */}
      <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center translate-y-3">
        <span className="text-[32px] leading-none font-bold text-gray-900 tracking-tight">
          {value}%
        </span>
        <span className={`text-sm font-semibold mt-1.5 flex items-center ${isPositive ? 'text-green-500' : 'text-red-500'}`}>
          {isPositive ? (
            <svg className="w-3 h-3 mr-0.5 fill-current" viewBox="0 0 20 20">
              <path d="M10 3l7 10H3z" />
            </svg>
          ) : (
            <svg className="w-3 h-3 mr-0.5 fill-current" viewBox="0 0 20 20">
              <path d="M10 17l-7-10h14z" />
            </svg>
          )}
          {trend}%
        </span>
      </div>

      {/* Labels */}
      <div className="absolute bottom-0 left-0 -translate-x-3 translate-y-8 text-xs text-gray-400 font-medium">
        Low
      </div>
      <div className="absolute bottom-0 right-0 translate-x-3 translate-y-8 text-xs text-gray-400 font-medium">
        High
      </div>
    </div>
  );
}
