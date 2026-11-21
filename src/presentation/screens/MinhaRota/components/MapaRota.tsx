import React from 'react';
import { PontoDeColeta } from '@domain/entities/PontoDeColeta';
import { RotaMap } from '../../../components/MapView/MapView';

interface Props {
  pontos: PontoDeColeta[];
  pontoSelecionadoId?: string;
  onSelectPonto: (ponto: PontoDeColeta) => void;
}

export function MapaRota({ pontos, pontoSelecionadoId, onSelectPonto }: Props) {
  return <RotaMap pontos={pontos} pontoSelecionadoId={pontoSelecionadoId} onSelectPonto={onSelectPonto} />;
}