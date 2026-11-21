export type RootStackParamList = {
  IdentificacaoTurno: undefined;
  Main: undefined;
  DetalhePonto: { pontoId: string };
  ReportarOcorrencia: { pontoId: string };
  FechamentoRota: undefined;
};

export type MainTabParamList = {
  MinhaRota: undefined;
  PontoAtual: { pontoId?: string } | undefined;
  Historico: undefined;
  Perfil: undefined;
};