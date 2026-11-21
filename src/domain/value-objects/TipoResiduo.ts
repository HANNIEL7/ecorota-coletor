export type TipoResiduo = 'reciclavel' | 'organico' | 'rejeito';

export const ROTULO_RESIDUO: Record<TipoResiduo, string> = {
  reciclavel: 'Reciclável Seco',
  organico: 'Orgânico / Compostável',
  rejeito: 'Rejeitos Diversos',
};