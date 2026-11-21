import { EventoDeColeta } from '@domain/entities/EventoDeColeta';
import { Rota } from '@domain/entities/Rota';
import { IRotaRepository } from '@domain/repositories/IRotaRepository';
import { StatusPonto } from '@domain/value-objects/StatusPonto';
import { rotaMock } from '../mocks/rotaMock';

export class RotaRepositoryMock implements IRotaRepository {
  private rota: Rota;
  private readonly eventos: EventoDeColeta[] = [];

  constructor(rotaInicial: Rota = rotaMock) {
    this.rota = rotaInicial;
  }

  async obterRotaDoDia(): Promise<Rota> {
    return this.rota;
  }

  async registrarEvento(evento: EventoDeColeta): Promise<void> {
    this.eventos.push(evento);
    const ponto = this.rota.pontos.find((p) => p.id === evento.pontoId);
    const somaTon =
      evento.status === StatusPonto.RETIRADO && ponto ? ponto.cargaEstimadaKg / 1000 : 0;

    this.rota = {
      ...this.rota,
      volumeRecolhidoTon: this.rota.volumeRecolhidoTon + somaTon,
      pontos: this.rota.pontos.map((p) =>
        p.id === evento.pontoId ? { ...p, status: evento.status } : p,
      ),
    };
  }

  // Usado nos testes para conferir o que foi registrado.
  obterEventos(): readonly EventoDeColeta[] {
    return this.eventos;
  }
}