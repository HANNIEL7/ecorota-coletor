import { create } from 'zustand';
import { Rota } from '@domain/entities/Rota';
import { rotaMock } from '@infra/mocks/rotaMock';
import { MarcarPontoComoRetirado } from '@application/usecases/MarcarPontoComoRetirado';
import { ObterRotaDoDia } from '@application/usecases/ObterRotaDoDia';

interface RotaState {
  rota: Rota;
  online: boolean;
  erro?: string;
  marcarRetirado: (pontoId: string, fotoUri?: string) => Promise<void>;
  setOnline: (online: boolean) => void;
}

let obterRotaDoDia: ObterRotaDoDia | undefined;
let marcarPontoComoRetirado: MarcarPontoComoRetirado | undefined;

export function configurarRotaUseCases(useCases: {
  obterRotaDoDia: ObterRotaDoDia;
  marcarPontoComoRetirado: MarcarPontoComoRetirado;
}): void {
  obterRotaDoDia = useCases.obterRotaDoDia;
  marcarPontoComoRetirado = useCases.marcarPontoComoRetirado;
}

export const useRotaStore = create<RotaState>((set) => ({
  rota: rotaMock,
  online: true,
  marcarRetirado: async (pontoId, fotoUri) => {
    if (!marcarPontoComoRetirado) {
      throw new Error('Casos de uso da rota não foram configurados.');
    }

    const rotaAtualizada = await marcarPontoComoRetirado.execute({ pontoId, fotoUri });
    set({ rota: rotaAtualizada, erro: undefined });
  },
  setOnline: (online) => set({ online }),
}));

export async function carregarRota(): Promise<void> {
  if (!obterRotaDoDia) {
    throw new Error('Caso de uso da rota não foi configurado.');
  }
  try {
    setRota(await obterRotaDoDia.execute());
  } catch (error) {
    setRotaError(error instanceof Error ? error.message : 'Não foi possível carregar a rota.');
  }
}

function setRota(rota: Rota): void {
  useRotaStore.setState({ rota, erro: undefined });
}

function setRotaError(erro: string): void {
  useRotaStore.setState({ erro });
}