import { Rota } from '../entities/Rota';
import { StatusPonto } from '../value-objects/StatusPonto';

export function pontosConcluidos(rota: Rota): number {
  return rota.pontos.filter(
    (p) => p.status === StatusPonto.RETIRADO || p.status === StatusPonto.PROBLEMA,
  ).length;
}

export function percentualConcluido(rota: Rota): number {
  if (rota.pontos.length === 0) return 0;
  return Math.round((pontosConcluidos(rota) / rota.pontos.length) * 100);
}

export function proximoPonto(rota: Rota) {
  return rota.pontos.find(
    (p) => p.status === StatusPonto.PENDENTE || p.status === StatusPonto.EXTRA,
  );
}

export function podeFinalizar(rota: Rota): boolean {
  return rota.pontos.every((p) => p.status !== StatusPonto.PENDENTE && p.status !== StatusPonto.EXTRA);
}
export function buscarPonto(rota: Rota, pontoId: string) {
  return rota.pontos.find((p) => p.id === pontoId);
}