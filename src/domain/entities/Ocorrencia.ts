import { MotivoOcorrencia } from '../value-objects/MotivoOcorrencia';

export interface Ocorrencia {
  id: string;
  pontoId: string;
  motivo: MotivoOcorrencia;
  observacao?: string;
  fotosUri: string[];
  reprogramarProximoTurno: boolean;
  registradaEm: string; // ISO 8601, horário da ação em campo
}