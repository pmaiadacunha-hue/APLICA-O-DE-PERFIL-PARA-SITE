import React from 'react';
import { ShapeType } from '../types';

interface ShapeSelectorProps {
  selectedShape: ShapeType;
  onSelect: (shape: ShapeType) => void;
}

const shapes: { name: ShapeType; icon: React.ReactNode }[] = [
  {
    name: 'Triângulo',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M12 4L4 20H20L12 4Z"></path>
      </svg>
    ),
  },
  {
    name: 'Quadrado',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect height="14" rx="1" width="14" x="5" y="5"></rect>
      </svg>
    ),
  },
  {
    name: 'Retangular',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect height="12" rx="1" width="18" x="3" y="6"></rect>
      </svg>
    ),
  },
  {
    name: 'Oval',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <ellipse cx="12" cy="12" rx="9" ry="5"></ellipse>
      </svg>
    ),
  },
  {
    name: 'Trapézio',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path d="M7 6L3 18H21L17 6H7Z"></path>
      </svg>
    ),
  },
  {
    name: 'Perfil Chato',
    icon: (
      <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <rect height="4" rx="0.5" width="18" x="3" y="10"></rect>
      </svg>
    ),
  },
];

export default function ShapeSelector({ selectedShape, onSelect }: ShapeSelectorProps) {
  return (
    <section className="py-6 px-4" data-purpose="shape-selector">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">1. Selecionar Geometria</h2>
      <div className="flex overflow-x-auto gap-4 no-scrollbar pb-2">
        {shapes.map((shape) => {
          const isActive = selectedShape === shape.name;
          return (
            <div
              key={shape.name}
              onClick={() => onSelect(shape.name)}
              className={`flex-shrink-0 w-24 h-24 flex flex-col items-center justify-center rounded-xl border cursor-pointer transition-colors ${
                isActive
                  ? 'border-sky-400 bg-sky-400/10 text-sky-400'
                  : 'border-slate-700 bg-slate-800/50 text-slate-400 hover:border-slate-500'
              }`}
            >
              {shape.icon}
              <span className="text-xs font-medium">{shape.name}</span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
