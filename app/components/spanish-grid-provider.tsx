import React from 'react';

// Componente para proporcionar localización en español para los grids de Kendo
export const SpanishGridProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="kendo-grid-container">
      {children}
    </div>
  );
};
