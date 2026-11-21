export enum MotivoOcorrencia {
  ACESSO_BLOQUEADO = 'acesso_bloqueado',
  PONTO_VAZIO = 'ponto_vazio',
  CACAMBA_CONTAMINADA = 'cacamba_contaminada',
  PORTAO_FECHADO = 'portao_fechado',
  OUTRO = 'outro',
}

export const ROTULO_MOTIVO: Record<MotivoOcorrencia, string> = {
  [MotivoOcorrencia.ACESSO_BLOQUEADO]: 'Acesso Bloqueado',
  [MotivoOcorrencia.PONTO_VAZIO]: 'Ponto Vazio',
  [MotivoOcorrencia.CACAMBA_CONTAMINADA]: 'Caçamba Contaminada',
  [MotivoOcorrencia.PORTAO_FECHADO]: 'Portão Fechado',
  [MotivoOcorrencia.OUTRO]: 'Outro Motivo',
};