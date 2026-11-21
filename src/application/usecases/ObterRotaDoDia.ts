import { Rota } from '@domain/entities/Rota';
import { IRotaRepository } from '@domain/repositories/IRotaRepository';

export class ObterRotaDoDia {
  constructor(private readonly rotaRepository: IRotaRepository) {}

  execute(): Promise<Rota> {
    return this.rotaRepository.obterRotaDoDia();
  }
}