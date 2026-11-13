export interface Coletor {
  id: string;
  nome: string;
matricula: string;
papel: 'Motorista' | 'Coletor Lider' | 'Coletor';
admissao: string;
dataDemissao?: string;
emTurnoAtivo: boolean;
horarioTurno?: string; // "07:00 - 15:00"
}
