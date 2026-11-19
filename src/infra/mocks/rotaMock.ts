import { Rota } from '@domain/entities/Rota';
import { StatusPonto } from '@domain/value-objects/StatusPonto';

// 42 pontos: 28 concluídos, o 29 é o próximo (como no design)
const base = { latitude: -23.5875, longitude: -46.6345 };

export const rotaMock: Rota = {
  id: 'rota-sul-04',
  equipeNome: 'Equipe Sul 04',
  veiculo: 'Caminhão 182',
  data: new Date('2023-10-01'),
  tempoDecorridoMin: 195,
  volumeRecolhidoTon: 4.8,
  pontos: Array.from({ length: 42 }, (_, i) => {
    const numero = i + 1;
    const status =
      numero === 14 || numero === 27
        ? numero === 14 ? StatusPonto.PROBLEMA : StatusPonto.RETIRADO
        : numero < 29 ? StatusPonto.RETIRADO : StatusPonto.PENDENTE;
    return {
      id: `ponto-${numero}`,
      numero,
      endereco: numero === 29 ? 'Rua das Acácias, 450' : `Rua Exemplo, ${numero * 10}`,
      coordenadas: {
        latitude: base.latitude + i * 0.0008,
        longitude: base.longitude + (i % 2 === 0 ? 0.0006 : -0.0004) * (i % 5),
      },
      tipoResiduoEsperado: 'Reciclável' as const,
      containeres: numero === 29 ? 3 : 2,
      descricaoContaineres:
        numero === 29 ? '3 Contêineres Azuis (Papel/Plástico)' : '2 Contêineres',
      cargaEstimada: numero === 29 ? 180 : 120,
      distanciaMetros: numero === 29 ? 350 : undefined,
      instrucaoOperacional:
        numero === 29 ? 'Portão de serviço nos fundos - liberar com zelador Sr. Carlos.' : undefined,
      status,
    };
  }),
};