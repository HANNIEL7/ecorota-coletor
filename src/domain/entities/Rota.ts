import { PontoDeColeta } from './PontoDeColeta';

export interface Rota {
  id: string;
  codigo: string; // "04B"
  setor: string; // "Sul"
  equipeNome: string;
  veiculo: string;
  pontos: PontoDeColeta[];
  tempoDecorridoMin: number;
  volumeRecolhidoTon: number;
}