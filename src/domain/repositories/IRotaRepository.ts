import { EventoDeColeta } from '../entities/EventoDeColeta';
import { Rota } from '../entities/Rota';

export interface IRotaRepository {
  obterRotaDoDia(): Promise<Rota>;
  registrarEvento(evento: EventoDeColeta): Promise<void>;
} 