import { Ocorrencia } from '../entities/Ocorrencia';

export interface IOcorrenciaRepository {
  registrar(ocorrencia: Ocorrencia): Promise<void>;
}