# Documentação de Arquitetura — App do Coletor (EcoRota)

## 1. Visão geral

Este documento descreve a organização de pastas, as responsabilidades de cada camada e as regras de dependência do App do Coletor. O projeto segue Clean Architecture com quatro camadas (Domain, Application, Infrastructure e Presentation), usando React Native com TypeScript.

### 1.1 Objetivo da arquitetura
Isolar as regras de negócio de frameworks e detalhes técnicos, de modo que a troca do mock atual por uma API real, ou de uma biblioteca de mapa por outra, não exija alteração nas regras do domínio nem nos casos de uso.

### 1.2 Stack de referência

| Categoria | Tecnologia |
|---|---|
| Linguagem | TypeScript (strict) |
| Framework | React Native com Expo |
| Gerenciador de pacotes | npm |
| Navegação | React Navigation |
| Estado | Zustand |
| Cache e sincronização | TanStack Query |
| Armazenamento offline | react-native-mmkv |
| Ambiente | Docker (Metro Bundler) |

---

## 2. Regra de dependência

```
presentation  --->  application  --->  domain
infrastructure  --->  domain   (implementa os contratos definidos no domain)
```

| Camada | Pode importar | Não pode importar |
|---|---|---|
| Domain | Nada externo | Qualquer outra camada ou biblioteca |
| Application | Domain | Infrastructure e Presentation |
| Infrastructure | Domain | Application e Presentation |
| Presentation | Application e Domain (somente tipos) | Infrastructure |

A ligação entre os casos de uso e as implementações concretas (mock ou API real) acontece na raiz do app, em `App.tsx`, por injeção de dependência.

---

## 3. Estrutura de pastas

```
ecorota-coletor/
├── docs/
├── assets/
├── __tests__/
├── App.tsx
├── Dockerfile
├── docker-compose.yml
└── src/
    ├── domain/
    │   ├── entities/
    │   ├── value-objects/
    │   ├── repositories/
    │   └── rules/
    ├── application/
    │   ├── usecases/
    │   └── dtos/
    ├── infra/
    │   ├── api/
    │   ├── repositories/
    │   ├── storage/
    │   ├── services/
    │   └── mocks/
    ├── presentation/
    │   ├── screens/
    │   ├── components/
    │   ├── navigation/
    │   ├── hooks/
    │   ├── store/
    │   └── theme/
    └── shared/
        ├── types/
        ├── constants/
        └── utils/
```

---

## 4. Camada de Domínio (`src/domain`)

Regras de negócio puras, em TypeScript, sem dependência de React Native ou de bibliotecas.

| Pasta | Conteúdo |
|---|---|
| `entities/` | Coletor, Equipe, Rota, PontoDeColeta, EventoDeColeta, Ocorrencia, CargaColetada, Epi |
| `value-objects/` | StatusPonto, TipoResiduo, MotivoOcorrencia, PapelEquipe |
| `repositories/` | Interfaces (contratos) como IRotaRepository, IOcorrenciaRepository, IColetorRepository |
| `rules/` | Regras de negócio reutilizáveis, como RotaRules |

### 4.1 Regras de negócio no domínio
- Uma rota só pode ser finalizada quando todos os pontos tiverem status definido (retirado ou ocorrência registrada).
- Ocorrência de caçamba contaminada exige foto antes do registro.
- O timestamp de cada evento é o da ação em campo, não o da sincronização.

---

## 5. Camada de Aplicação (`src/application`)

Casos de uso que orquestram as entidades e dependem apenas das interfaces do domínio.

| Caso de uso | Responsabilidade |
|---|---|
| IniciarTurno | Valida matrícula, equipe, veículo e checklist de EPIs |
| ObterRotaDoDia | Retorna a rota e os pontos do turno |
| MarcarPontoComoRetirado | Registra a coleta de um ponto |
| RegistrarOcorrencia | Registra o motivo da não coleta, com foto e observação |
| AceitarPontoExtra | Insere na rota um ponto adicionado dinamicamente |
| FinalizarRota | Consolida a carga e envia o relatório do turno |
| ObterHistorico | Lista as rotas concluídas e os indicadores do período |
| ObterPerfilColetor | Retorna dados, desempenho e conformidade de EPIs |
| SincronizarDadosOffline | Envia a fila de eventos pendentes quando há conexão |

Cada caso de uso expõe um único método `execute()`. Os DTOs em `dtos/` definem o formato dos dados que cruzam a fronteira entre Application e Presentation.

---

## 6. Camada de Infraestrutura (`src/infra`)

Implementações concretas e integrações externas.

| Pasta | Conteúdo |
|---|---|
| `api/` | Cliente HTTP (axios) e ColetorApi, que delega para os mocks até o backend existir |
| `repositories/` | Implementações dos contratos do domínio (RotaRepositoryMock, e depois as versões com API) |
| `storage/` | mmkvStorage e FilaSincronizacao, a fila de eventos offline |
| `services/` | LocationService (expo-location), CameraService (expo-image-picker), NetworkService (netinfo) |
| `mocks/` | JSONs de rota, coletor e histórico usados na fase visual |

---

## 7. Camada de Apresentação (`src/presentation`)

Telas, componentes, navegação e estado de interface.

### 7.1 Telas

| Pasta | Tela correspondente no design |
|---|---|
| `IdentificacaoTurno/` | Identificação do Turno |
| `MinhaRota/` | Minha Rota (mapa, progresso, próximo ponto) |
| `DetalhePonto/` | Detalhe do Ponto (ponto atual) |
| `ReportarOcorrencia/` | Reportar Ocorrência |
| `FechamentoRota/` | Fechamento de Rota |
| `Historico/` | Histórico Operacional |
| `Perfil/` | Perfil do coletor |

Cada tela tem uma subpasta `components/` para componentes usados apenas por ela. Um componente só sobe para `presentation/components/` quando uma segunda tela precisar dele.

### 7.2 Design system compartilhado (`presentation/components`)
Button, Card, StatusBadge, ProgressBar, BottomNav, AppHeader, OfflineBanner, StatCard, BottomSheet e ToggleRow.

### 7.3 Demais pastas

| Pasta | Função |
|---|---|
| `navigation/` | AppNavigator (decide entre fluxo de turno e app principal), MainTabs e tipagem das rotas |
| `hooks/` | Hooks que ligam as telas aos casos de uso (useRota, useConexao, useOcorrencia) |
| `store/` | Stores Zustand: turnoStore, rotaStore, syncStore |
| `theme/` | Cores, tipografia e espaçamentos extraídos do design |

---

## 8. Camada compartilhada (`src/shared`)

Tipos genéricos, constantes e utilitários sem regra de negócio, como formatadores de peso, distância, duração e datas.

---

## 9. Convenções

| Item | Padrão |
|---|---|
| Componentes e telas | PascalCase, um componente por arquivo (`StatusBadge.tsx`) |
| Hooks | Prefixo `use` (`useRota.ts`) |
| Casos de uso | Verbo no infinitivo (`FinalizarRota.ts`) |
| Interfaces de repositório | Prefixo `I` (`IRotaRepository.ts`) |
| Imports | Path aliases: `@domain`, `@application`, `@infra`, `@presentation`, `@shared` |
| Commits | Conventional Commits (`feat:`, `fix:`, `chore:`, `docs:`) |
| Branches | `feature/<nome-da-tela-ou-funcionalidade>` |

---

## 10. Testes por camada

| Camada | Tipo de teste | Ferramenta |
|---|---|---|
| Domain | Unitário, sem mocks de framework | Jest |
| Application | Unitário com repositórios falsos | Jest |
| Infrastructure | Integração (fila offline, storage) | Jest |
| Presentation | Componentes e telas | React Native Testing Library |

---

## 11. Evolução prevista

- Substituir os repositórios mock por implementações com a API Spring Boot, sem alterar Application nem Presentation.
- Habilitar a fila de sincronização offline em ponta a ponta.
- Adicionar testes automatizados por camada e pipeline de CI.