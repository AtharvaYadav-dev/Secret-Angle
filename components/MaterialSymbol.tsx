import React from 'react';

interface MaterialSymbolProps {
  name: string;
  size?: number;
  className?: string;
}

export const MaterialSymbol = ({ name, size = 24, className = "" }: MaterialSymbolProps) => {
  return (
    <span 
      className={`material-symbols-outlined ${className}`}
      style={{ fontSize: size }}
    >
      {name}
    </span>
  );
};
