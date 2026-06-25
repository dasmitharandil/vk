import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`grid grid-cols-3 gap-[2px] ${className}`}>
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
      <div className="w-1.5 h-1.5" />
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
      <div className="w-1.5 h-1.5" />
      <div className="w-1.5 h-1.5" />
      <div className="w-1.5 h-1.5 bg-current rounded-full" />
    </div>
  );
}
