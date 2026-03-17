import React from 'react';

interface StatCardProps {
  value: string;
  label: string;
  suffix?: string;
}

export function StatCard({ value, label, suffix = '' }: StatCardProps) {
  return (
    <div className="text-center p-8">
      <div className="text-5xl font-bold text-[#3C78D5] mb-2">
        {value}
        {suffix && <span className="text-4xl">{suffix}</span>}
      </div>
      <div className="text-gray-600 uppercase tracking-wider text-sm">{label}</div>
    </div>
  );
}
