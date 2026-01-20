import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, className, ...props }) => {
  return (
    <div className="flex flex-col gap-1.5 mb-4">
      <label className="text-xs uppercase tracking-wider text-vision-muted font-bold ml-1">
        {label}
      </label>
      <input
        className={`bg-[#222] border border-[#333] text-white rounded-lg px-4 py-3 focus:outline-none focus:border-vision-green focus:ring-1 focus:ring-vision-green transition-all duration-300 placeholder-gray-600 ${className}`}
        {...props}
      />
      {error && <span className="text-red-500 text-xs ml-1">{error}</span>}
    </div>
  );
};