import { ShapeType, Dimensions } from '../types';

interface DimensionsInputProps {
  shape: ShapeType;
  dimensions: Dimensions;
  onChange: (dimensions: Dimensions) => void;
}

export default function DimensionsInput({ shape, dimensions, onChange }: DimensionsInputProps) {
  const handleChange = (field: keyof Dimensions, value: string) => {
    onChange({ ...dimensions, [field]: value });
  };

  const renderShapeInputs = () => {
    switch (shape) {
      case 'Quadrado':
        return (
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Lado (mm)</label>
            <input 
              type="number" 
              step="0.001" 
              placeholder="0.000" 
              value={dimensions.side || ''}
              onChange={(e) => handleChange('side', e.target.value)}
              className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
            />
          </div>
        );
      case 'Oval':
        return (
          <>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Eixo Maior (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.majorAxis || ''}
                onChange={(e) => handleChange('majorAxis', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Eixo Menor (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.minorAxis || ''}
                onChange={(e) => handleChange('minorAxis', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
          </>
        );
      case 'Trapézio':
        return (
          <>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Base Maior (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.baseMajor || ''}
                onChange={(e) => handleChange('baseMajor', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Base Menor (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.baseMinor || ''}
                onChange={(e) => handleChange('baseMinor', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Altura (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.height || ''}
                onChange={(e) => handleChange('height', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
          </>
        );
      default:
        return (
          <>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Largura (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.width || ''}
                onChange={(e) => handleChange('width', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Altura (mm)</label>
              <input 
                type="number" 
                step="0.001" 
                placeholder="0.000" 
                value={dimensions.height || ''}
                onChange={(e) => handleChange('height', e.target.value)}
                className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
              />
            </div>
          </>
        );
    }
  };

  return (
    <section className="px-4 py-4" data-purpose="dimensions-input-group">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">3. Dimensões (mm)</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {renderShapeInputs()}
        
        {shape !== 'Oval' && (
          <div>
            <label className="block text-[10px] text-sky-400 mb-1 uppercase tracking-wide font-bold">Raio (mm)</label>
            <input 
              type="number" 
              step="0.001" 
              placeholder="0.000" 
              value={dimensions.radius || ''}
              onChange={(e) => handleChange('radius', e.target.value)}
              className="w-full bg-sky-500/10 border border-sky-500/30 rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
            />
          </div>
        )}

        <div>
          <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Tolerância (mm)</label>
          <input 
            type="text" 
            placeholder="Ex: ±0.1" 
            value={dimensions.tolerance || ''}
            onChange={(e) => handleChange('tolerance', e.target.value)}
            className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
          />
        </div>
      </div>
    </section>
  );
}
