import { StatusPonto } from '../value-objects/StatusPonto';

export interface EventoDeColeta {
  id: string;
  rotaId: string;
  pontoId: string;
  status: StatusPonto;
  ocorridoEm: string; // ISO 8601, horário da ação em campo (não o da sincronização)
  fotoUri?: string;
  sincronizado: boolean;
}