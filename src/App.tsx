import { useState } from 'react';
import { QuoteData, ShapeType, HardnessType, FormatType } from './types';
import { Menu, Layers } from 'lucide-react';
import ShapeSelector from './components/ShapeSelector';
import DimensionsInput from './components/DimensionsInput';
import MaterialSpecs from './components/MaterialSpecs';
import Visualizations from './components/Visualizations';

export default function App() {
  const [quoteData, setQuoteData] = useState<QuoteData>({
    shape: 'Perfil Chato',
    dimensions: { width: '', height: '', radius: '', tolerance: '' },
    quantity: '',
    hardnessType: 'Hrb',
    hardnessValue: '',
    format: 'Barra',
  });

  const handleSendEmail = () => {
    const { shape, dimensions, quantity, hardnessType, hardnessValue, format } = quoteData;
    
    let dimsText = '';
    if (shape === 'Quadrado') {
      dimsText = `- Lado: ${dimensions.side || 0} mm`;
    } else if (shape === 'Oval') {
      dimsText = `- Eixo Maior: ${dimensions.majorAxis || 0} mm\n- Eixo Menor: ${dimensions.minorAxis || 0} mm`;
    } else if (shape === 'Trapézio') {
      dimsText = `- Base Maior: ${dimensions.baseMajor || 0} mm\n- Base Menor: ${dimensions.baseMinor || 0} mm\n- Altura: ${dimensions.height || 0} mm`;
    } else {
      dimsText = `- Largura: ${dimensions.width || 0} mm\n- Altura: ${dimensions.height || 0} mm`;
    }

    if (shape !== 'Oval') {
      dimsText += `\n- Raio: ${dimensions.radius || 0} mm`;
    }
    
    dimsText += `\n- Tolerância Dimensional: ${dimensions.tolerance || 'Não especificada'}`;

    const subject = `Solicitação de Orçamento - Perfil ${shape}`;
    const body = `Olá, gostaria de solicitar um orçamento com as seguintes especificações:

1. Geometria: ${shape}

2. Dimensões:
${dimsText}

3. Especificações do Material:
- Quantidade: ${quantity || 0} kg
- Dureza: ${hardnessValue || 'Não especificada'} ${hardnessType}
- Formato: ${format}

Aguardo retorno.
Obrigado.`;

    window.location.href = `mailto:comercial@fortlaminacao.com.br?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="flex flex-col h-full min-h-screen font-sans antialiased">
      <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-sky-500 rounded-sm flex items-center justify-center">
            <Layers className="h-5 w-5 text-white" />
          </div>
          <h1 className="text-lg font-bold tracking-tight text-white">Configurador de Perfis</h1>
        </div>
        <button className="text-slate-400 hover:text-white transition-colors">
          <Menu className="h-6 w-6" />
        </button>
      </header>

      <main className="flex-1 overflow-y-auto pb-28">
        <ShapeSelector 
          selectedShape={quoteData.shape} 
          onSelect={(shape) => setQuoteData({ ...quoteData, shape, dimensions: {} })} 
        />
        
        <Visualizations shape={quoteData.shape} dimensions={quoteData.dimensions} />

        <DimensionsInput 
          shape={quoteData.shape} 
          dimensions={quoteData.dimensions} 
          onChange={(dimensions) => setQuoteData({ ...quoteData, dimensions })} 
        />
        
        <MaterialSpecs 
          data={quoteData} 
          onChange={(data) => setQuoteData({ ...quoteData, ...data })} 
        />
      </main>

      <footer className="fixed bottom-0 left-0 right-0 p-4 bg-slate-900/95 border-t border-slate-800 backdrop-blur-lg z-50">
        <button 
          onClick={handleSendEmail}
          className="w-full bg-sky-600 hover:bg-sky-500 text-white font-bold py-4 rounded-xl shadow-lg shadow-sky-900/20 transition-all flex items-center justify-center gap-2"
        >
          Solicitar Orçamento por E-mail
          <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
          </svg>
        </button>
      </footer>
    </div>
  );
}
