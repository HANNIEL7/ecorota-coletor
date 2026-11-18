import { StatusPonto } from '../value-objects/StatusPonto';


export type TipoResiduoEsperado = 'Orgânico' | 'Reciclável' | 'Perigoso' | 'Outros';''

export interface PontoDeColeta {
  id: string;
  numero: number;
  endereco: string;
  coordenadas: {latitude: number; longitude: number};
  tipoResiduoEsperado: TipoResiduoEsperado;
  containeres: number;
  descricaoContaineres: string; // " 3 containeres azuis(Papel/Plastico), 1 container verde(Orgânico)"
  cargaEstimada: number; // em kg
  distanciaMetros?: number; // distância do ponto de coleta, calculado pelo GPS
  instrucaoOperacional: string; // "Evitar contato com o resíduo, usar luvas e máscara"
  status: StatusPonto; // "Ativo" | "Inativo" | "Contaminado"
  dataUltimaColeta?: string; // "2023-08-15T10:30:00Z"
  dataProximaColeta?: string; // "2023-08-22T10:30:00Z"
  observacoes?: string; // "Ponto de coleta próximo a escola, cuidado com crianças"
}
