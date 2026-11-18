import { Rota } from '../entities/Rota';
import { StatusPonto } from '../value-objects/StatusPonto';

export function pontoConcluidos(rota: Rota): number {
  return rota.pontos.filter((p) => p.status === StatusPonto.RETIRADO || p.status === StatusPonto.PROBLEMA,).length;
 }

export function pontoPendentes(rota:Rota): number {