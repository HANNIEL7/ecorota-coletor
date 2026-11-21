import { EventoDeColeta } from '@domain/entities/EventoDeColeta';
import { Rota } from '@domain/entities/Rota';
import { PontoNaoEncontradoError } from '@domain/errors/PontoNaoEncontradoError';
import { IRotaRepository } from '@domain/repositories/IRotaRepository';
import { buscarPonto } from '@domain/rules/RotaRules';
import { StatusPonto } from '@domain/value-objects/StatusPonto';

export interface MarcarPontoComoRetiradoInput {
  pontoId: string;
  fotoUri?: string;
}

export class MarcarPontoComoRetirado {
  constructor(
    private readonly rotaRepository: IRotaRepository,
    private readonly agora: () => Date = () => new Date(),
  ) {}

  async execute({ pontoId, fotoUri }: MarcarPontoComoRetiradoInput): Promise<Rota> {
    const rota = await this.rotaRepository.obterRotaDoDia();
    const ponto = buscarPonto(rota, pontoId);
    if (!ponto) throw new PontoNaoEncontradoError(pontoId);

    // Idempotente: marcar duas vezes (toque duplo, retry) não gera evento duplicado.
    if (ponto.status === StatusPonto.RETIRADO) return rota;

    const ocorridoEm = this.agora().toISOString(); // horário da ação em campo
    const evento: EventoDeColeta = {
      id: `${rota.id}:${pontoId}:${ocorridoEm}`,
      rotaId: rota.id,
      pontoId,
      status: StatusPonto.RETIRADO,
      ocorridoEm,
      fotoUri,
      sincronizado: false,
    };
    await this.rotaRepository.registrarEvento(evento);
    return this.rotaRepository.obterRotaDoDia();
  }
}