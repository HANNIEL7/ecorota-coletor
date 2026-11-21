import { Coletor } from '../entities/Coletor';
import { Equipe } from '../entities/Equipe';

export interface IColetorRepository {
  obterPorMatricula(matricula: string): Promise<Coletor | null>;
  obterEquipeDoTurno(coletorId: string): Promise<Equipe>;
}