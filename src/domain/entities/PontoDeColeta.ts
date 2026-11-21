import { StatusPonto } from '../value-objects/StatusPonto';
import { TipoResiduo } from '../value-objects/TipoResiduo';

export interface JanelaAtendimento {
  inicio: string; // "10:30"
  fim: string; // "10:45"
}

export interface PontoDeColeta {
  id: string;
  numero: number;
  endereco: string;
  complemento?: string; // "Condomínio Green Park"
  tipoLocal?: string; // "Condomínio Residencial"
  bairro?: string;
  zona?: string;
  janelaAtendimento?: JanelaAtendimento;
  coordenadas: { latitude: number; longitude: number };
  tipoResiduoEsperado: TipoResiduo;
  classeResiduo?: string; // "Classe A"
  materiaisAceitos?: string;
  conteineres: number;
  descricaoConteineres: string;
  cargaEstimadaKg: number;
  distanciaMetros?: number;
  instrucaoOperacional?: string;
  contatoOperacional?: string;
  status: StatusPonto;
}