import React from 'react';
import { UI_TEXT } from '../constants';

interface FloatingButtonProps {
  onClick: () => void;
  isOpen: boolean;
}

const FloatingButton: React.FC<FloatingButtonProps> = ({ onClick, isOpen }) => {
  if (isOpen) return null;

  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 bg-muhafiz-dark text-white p-4 rounded-full shadow-2xl hover:bg-muhafiz-light-green transition-all transform hover:scale-105 group"
      aria-label="Otvori chat sa Muhafizom"
    >
      <div className="flex flex-col items-end mr-2 hidden sm:block">
        <span className="text-sm font-semibold">{UI_TEXT.floatingButtonLabel}</span>
      </div>
      
      <div className="relative w-14 h-14 bg-muhafiz-beige rounded-full flex items-center justify-center border-2 border-muhafiz-accent overflow-hidden">
         {/* Placeholder for an elderly wise man or spiritual symbol */}
         <img 
            src="https://picsum.photos/200/200?grayscale" 
            alt="Muhafiz Avatar" 
            className="w-full h-full object-cover opacity-80"
         />
      </div>
      
      {/* Badge notification animation */}
      <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-4 w-4">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500"></span>
      </span>
    </button>
  );
};

export default FloatingButton;
