'use client';

import { useState, useRef, useEffect } from 'react';

type SearchBarProps = {
  active: boolean;
  onSearch: () => void;
  reducedMotion: boolean;
};

export function SearchBar({ active, onSearch, reducedMotion }: SearchBarProps) {
  const [isFocused, setIsFocused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch();
  };

  return (
    <form
      id="memoryWebSearchBar"
      onSubmit={handleSubmit}
      className="w-full max-w-2xl transition-all duration-200"
      style={{
        opacity: active ? 1 : 0,
        transform: reducedMotion 
          ? 'none' 
          : `translateY(${active ? '0' : '30px'}) scale(${isFocused ? 1 : isHovered ? 0.97 : 1})`,
        transition: reducedMotion 
          ? 'opacity 0.6s cubic-bezier(0.25, 0.8, 0.25, 1)' 
          : 'all 0.6s cubic-bezier(0.25, 0.8, 0.25, 1), transform 0.2s ease-in-out',
        willChange: active ? 'transform, opacity' : 'auto',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="relative flex items-center bg-[#0a0a0a] rounded-2xl px-6 py-4 border-2 transition-all duration-220"
        style={{
          borderColor: isFocused || isHovered ? '#ffffff' : '#1a1a1a',
          boxShadow: isFocused || isHovered 
            ? '0 4px 12px rgba(255, 255, 255, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.08)' 
            : '0 2px 8px rgba(0, 0, 0, 0.8)',
        }}
      >
        <input
          ref={inputRef}
          type="text"
          placeholder="Search your memory web..."
          className="flex-1 bg-transparent text-[#ffffff] placeholder-[#606060] text-lg outline-none"
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
        />
        <button
          type="submit"
          className="ml-4 w-10 h-10 flex items-center justify-center rounded-full bg-[#ffffff] hover:bg-[#f0f0f0] transition-colors duration-200"
          aria-label="Search"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M9 17A8 8 0 1 0 9 1a8 8 0 0 0 0 16zM18 18l-4-4"
              stroke="#000000"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </form>
  );
}
