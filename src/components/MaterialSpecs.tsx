import { QuoteData, HardnessType, FormatType } from '../types';

interface MaterialSpecsProps {
  data: QuoteData;
  onChange: (data: Partial<QuoteData>) => void;
}

export default function MaterialSpecs({ data, onChange }: MaterialSpecsProps) {
  return (
    <section className="px-4 py-6" data-purpose="material-specs">
      <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">4. Especificações do Material</h2>
      <div className="flex flex-col gap-4">
        
        <div>
          <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Quantidade Necessária (kg)</label>
          <input 
            type="number" 
            placeholder="Ex: 500" 
            value={data.quantity}
            onChange={(e) => onChange({ quantity: e.target.value })}
            className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Faixa de Dureza</label>
            <input 
              type="text" 
              placeholder="Ex: 20-30" 
              value={data.hardnessValue}
              onChange={(e) => onChange({ hardnessValue: e.target.value })}
              className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all" 
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 uppercase tracking-wide">Unidade</label>
            <select 
              value={data.hardnessType}
              onChange={(e) => onChange({ hardnessType: e.target.value as HardnessType })}
              className="w-full input-glass rounded-lg py-2.5 px-3 text-white text-sm focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all appearance-none"
            >
              <option value="Hrb">Hrb</option>
              <option value="Hrc">Hrc</option>
              <option value="Hb">Hb</option>
              <option value="HV">HV</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-[10px] text-slate-400 mb-2 uppercase tracking-wide">Formato de Entrega</label>
          <div className="flex gap-4">
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="format" 
                value="Rolo" 
                checked={data.format === 'Rolo'}
                onChange={(e) => onChange({ format: e.target.value as FormatType })}
                className="text-sky-500 focus:ring-sky-500 bg-slate-800 border-slate-600"
              />
              <span className="text-sm text-white">Rolo</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input 
                type="radio" 
                name="format" 
                value="Barra" 
                checked={data.format === 'Barra'}
                onChange={(e) => onChange({ format: e.target.value as FormatType })}
                className="text-sky-500 focus:ring-sky-500 bg-slate-800 border-slate-600"
              />
              <span className="text-sm text-white">Barra</span>
            </label>
          </div>
        </div>

      </div>
    </section>
  );
}
