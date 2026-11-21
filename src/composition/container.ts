import { MarcarPontoComoRetirado } from '@application/usecases/MarcarPontoComoRetirado';
import { ObterRotaDoDia } from '@application/usecases/ObterRotaDoDia';
import { RotaRepositoryMock } from '@infra/repositories/RotaRepositoryMock';
import { configurarRotaUseCases } from '@presentation/store/rotaStore';

export function montarDependencias(): void {
  // Quando a API existir, troque o mock por RotaRepositoryApi aqui e só aqui.
  const rotaRepository = new RotaRepositoryMock();

  configurarRotaUseCases({
    obterRotaDoDia: new ObterRotaDoDia(rotaRepository),
    marcarPontoComoRetirado: new MarcarPontoComoRetirado(rotaRepository),
  });
}