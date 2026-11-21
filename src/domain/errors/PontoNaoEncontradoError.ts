export class PontoNaoEncontradoError extends Error {
  constructor(public readonly pontoId: string) {
    super(`Ponto de coleta não encontrado: ${pontoId}`);
    this.name = 'PontoNaoEncontradoError';
    Object.setPrototypeOf(this, PontoNaoEncontradoError.prototype);
  }
}