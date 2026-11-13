export interface IntegranteEquipe {
  nome: string;
  papel: 'Motorista' | 'Coletor Lider' | 'Coletor';
  presente: boolean;
}

export interface Equipe {
  id: string; 
  nome : string; // "Equipe Sul 02"
  veiculo: string; // "Caminhão - ford #ECO-77"
  setorRota: string; // "Rota B - Graças & Imbiribeira"
  integrantes: IntegranteEquipe[];
}
