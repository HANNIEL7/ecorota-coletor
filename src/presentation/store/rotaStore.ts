import { create } from 'zustand';
import { Rota } from '@domain/entities/Rota';
import { StatusPonto } from '@domain/value-objects/StatusPonto';
import { rotaMock } from '@infra/mocks/rotaMock';

interface RotaState {
  rota: Rota;
  online: boolean;
  marcarRetirado: (pontoId: string) => void;
  setOnline: (online: boolean) => void;
}

export const useRotaStore = create<RotaState>((set) => ({
  rota: rotaMock,
  online: true,
  marcarRetirado: (pontoId) =>
    set((state) => ({
      rota: {
        ...state.rota,
        pontos: state.rota.pontos.map((p) =>
          p.id === pontoId ? { ...p, status: StatusPonto.RETIRADO } : p,
        ),
      },
    })),
  setOnline: (online) => set({ online }),
}));