export interface Coletor {
  id: string;
  nome: string;
  matricula: string;
  papel: 'Motorista' | 'Coletor Lider' | 'Coletor';
  admissao: string;
  dataDemissao?: string;
  emTurnoAtivo: boolean;
  horarioTurno?: string;
}
