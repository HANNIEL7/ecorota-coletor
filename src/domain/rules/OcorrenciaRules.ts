import { Ocorrencia } from '../entities/Ocorrencia';
import { MotivoOcorrencia } from '../value-objects/MotivoOcorrencia';

export const MAX_FOTOS_OCORRENCIA = 3;

export function motivoExigeFoto(motivo: MotivoOcorrencia): boolean {
  return motivo === MotivoOcorrencia.CACAMBA_CONTAMINADA;
}

export function motivoExigeObservacao(motivo: MotivoOcorrencia): boolean {
  return motivo === MotivoOcorrencia.OUTRO;
}

// Retorna a lista de erros; lista vazia significa ocorrência válida.
export function validarOcorrencia(
  ocorrencia: Pick<Ocorrencia, 'motivo' | 'fotosUri' | 'observacao'>,
): string[] {
  const erros: string[] = [];
  if (motivoExigeFoto(ocorrencia.motivo) && ocorrencia.fotosUri.length === 0) {
    erros.push('Foto obrigatória para este motivo.');
  }
  if (ocorrencia.fotosUri.length > MAX_FOTOS_OCORRENCIA) {
    erros.push(`Máximo de ${MAX_FOTOS_OCORRENCIA} fotos.`);
  }
  if (motivoExigeObservacao(ocorrencia.motivo) && !ocorrencia.observacao?.trim()) {
    erros.push('Descreva o motivo no relato.');
  }
  return erros;
}