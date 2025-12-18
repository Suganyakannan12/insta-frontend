import React, { useState } from 'react';

export const InputField = ({ placeholder, type, value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);
  const isPasswordType = type === 'password';

  return (
    <div className="relative w-full">
      <input
        type={isPasswordType && showPassword ? 'text' : type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full bg-[#1a1a1a] border border-[#363636] rounded-[3px] p-2.5 text-xs text-white placeholder-[#8e8e8e] focus:outline-none focus:border-[#a8a8a8] transition-all"
      />
      {isPasswordType && value.length > 0 && (
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-white font-semibold text-xs hover:text-[#8e8e8e]"
        >
          {showPassword ? 'Hide' : 'Show'}
        </button>
      )}
    </div>
  );
};