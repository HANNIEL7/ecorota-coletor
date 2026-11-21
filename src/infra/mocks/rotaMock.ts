import { Rota } from '@domain/entities/Rota';
import { StatusPonto } from '@domain/value-objects/StatusPonto';

const base = { latitude: -8.0528, longitude: -34.9003 };

export const rotaMock: Rota = {
  id: 'rota-sul-04',
  codigo: '04B',
  setor: 'Sul',
  equipeNome: 'Equipe Sul 04',
  veiculo: 'Caminhão 182',
  tempoDecorridoMin: 195,
  volumeRecolhidoTon: 4.8,
  pontos: Array.from({ length: 42 }, (_, i) => {
    const numero = i + 1;
    const status =
      numero === 14 ? StatusPonto.PROBLEMA : numero < 29 ? StatusPonto.RETIRADO : StatusPonto.PENDENTE;
    const ponto29 = numero === 29;

    return {
      id: `ponto-${numero}`,
      numero,
      endereco: ponto29 ? 'Rua Guilherme Pinto, 114' : `Rua Exemplo, ${numero * 10}`,
      coordenadas: {
        latitude: base.latitude + i * 0.0008,
        longitude: base.longitude + (i % 2 === 0 ? 0.0006 : -0.0004) * (i % 5),
      },
      tipoResiduoEsperado: 'reciclavel' as const,
      conteineres: ponto29 ? 6 : 2,
      descricaoConteineres: ponto29 ? '6 Contêineres Azuis (Papel/Plástico)' : '2 Contêineres',
      cargaEstimadaKg: ponto29 ? 350 : 120,
      distanciaMetros: ponto29 ? 350 : undefined,
      status,
      ...(ponto29 && {
        complemento: 'UNINASSAU - Centro Universitário Maurício de Nassau',
        tipoLocal: 'Instituição de ensino',
        bairro: 'Graças',
        zona: 'Recife - PE',
        janelaAtendimento: { inicio: '10:30', fim: '10:45' },
        classeResiduo: 'Classe A',
        materiaisAceitos: 'Papel, Papelão, Plástico PET, Vidro Temperado e Metais Limpos.',
        instrucaoOperacional: 'Entrada pela Rua Guilherme Pinto, ao lado do campus Graças.',
        contatoOperacional: 'Recepção da UNINASSAU para autorização de acesso.',
      }),
    };
  }),
};