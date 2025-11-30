"use client";

import React, { useRef, useState, MouseEvent, ReactNode } from "react";

interface HoverButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  glowColor?: string;
  backgroundColor?: string;
  textColor?: string;
  hoverTextColor?: string;
}

export function HoverButton({
  children,
  onClick,
  className = "",
  disabled = false,
  glowColor = "#00ffc3",
  backgroundColor = "#111827",
  textColor = "#ffffff",
  hoverTextColor = "#67e8f9",
}: HoverButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [glowPosition, setGlowPosition] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      setGlowPosition({ x, y });
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      disabled={disabled}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`
        relative inline-flex items-center justify-center overflow-hidden
        transition-colors duration-300 rounded-lg text-lg font-semibold
        px-6 py-4 cursor-pointer border border-transparent
        ${disabled ? "opacity-60 cursor-not-allowed" : ""}
        ${className}
      `}
      style={{
        backgroundColor,
        color: isHovered ? hoverTextColor : textColor,
      }}
      type="button"
    >
      <div
        className={`pointer-events-none absolute w-[220px] h-[220px] rounded-full opacity-60 transition-transform duration-300 ease-out -translate-x-1/2 -translate-y-1/2 ${
          isHovered ? "scale-110" : "scale-0"
        }`}
        style={{
          left: `${glowPosition.x}px`,
          top: `${glowPosition.y}px`,
          background: `radial-gradient(circle, ${glowColor} 15%, transparent 70%)`,
          zIndex: 0,
        }}
      />

      <span className="relative z-10">{children}</span>
    </button>
  );
}
