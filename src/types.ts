export type ShapeType = 'Triângulo' | 'Quadrado' | 'Retangular' | 'Oval' | 'Trapézio' | 'Perfil Chato';

export interface Dimensions {
  width?: string;
  height?: string;
  radius?: string;
  side?: string;
  majorAxis?: string;
  minorAxis?: string;
  baseMajor?: string;
  baseMinor?: string;
  tolerance?: string;
}

export type HardnessType = 'Hrb' | 'Hrc' | 'Hb' | 'HV';
export type FormatType = 'Rolo' | 'Barra';

export interface QuoteData {
  shape: ShapeType;
  dimensions: Dimensions;
  quantity: string;
  hardnessType: HardnessType;
  hardnessValue: string;
  format: FormatType;
}
