import { TipoResiduo } from '../value-objects/TipoResiduo';

export interface VolumePorTipo {
  tipo: TipoResiduo;
  pesoKg: number;
}

export interface CargaColetada {
  rotaId: string;
  volumes: VolumePorTipo[];
  destinoNome: string; // "Cooperativa Recicla Sul"
  documentoPesagem: string; // "DOC #ROTA-2024-04S"
}