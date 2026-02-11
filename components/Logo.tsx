import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <img 
      //src="https://www.jonaszolszewski.pl/wp-content/uploads/2026/02/Greentis_brandboard-2.pdf-2-e1770040381332.webp"
      src="https://greentis.pl/grafika/greentis_green_logo.jpg"
      alt="Greentis Logo" 
      className={className}
      style={{ objectFit: 'contain' }}
    />
  );
};