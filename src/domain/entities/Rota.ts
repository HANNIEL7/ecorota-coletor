import { PontoDeColeta } from './PontoDeColeta';

export interface Rota {
  id: string;
  equipeNome: string; // "Equipe Sul 04"
  veiculo: string; // "Caminhão 182"
  data: Date;
  pontos: PontoDeColeta[];
  tempoDecorridoMin: number;
  volumeRecolhidoTon: number;
}