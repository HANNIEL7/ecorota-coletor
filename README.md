# ecorota-coletor

## Visão geral

Este projeto segue uma organização em camadas inspirada em Clean Architecture, separando responsabilidades por domínio, aplicação, infraestrutura e apresentação.

## Arquitetura de pastas

```text
src/
  application/
    dtos/
    usecases/

  domain/
    entities/
    repositories/
    rules/
    value-objects/

  infra/
    api/
    mocks/
    repositories/
    services/
    storage/

  presentation/
    components/
      AppHeader/
      BottomNav/
      BottomSheet/
      Button/
      Card/
      OfflineBanner/
      ProgressBar/
      StatCard/
      StatusBadge/
      ToggleRow/
    hooks/
    navigation/
    screens/
      DetalhePonto/
        components/
      FechamentoRota/
        components/
      Historico/
        components/
      IdentificacaoTurno/
        components/
      MinhaRota/
        components/
      Perfil/
        components/
      ReportarOcorrencia/
        components/
    store/
    theme/

  shared/
    constants/
    types/
    utils/

assets/
  fonts/
  images/

__tests__/
  application/
  domain/
  presentation/

docs/
```

## Responsabilidade por camada

- application: casos de uso e DTOs que orquestram as regras de negócio e a comunicação entre as camadas.
- domain: entidades, regras de negócio, value objects e contratos de repositórios.
- infra: integrações externas, APIs, mocks, serviços e persistência.
- presentation: componentes visuais, hooks, navegação, telas e gerenciamento de estado da interface.
- shared: utilitários, tipos globais e constantes reutilizáveis em toda a aplicação.
- assets: imagens, fontes e recursos estáticos.
- __tests__: testes automatizados por camada de responsabilidade.
- docs: documentação do projeto.

Essa estrutura ajuda a manter o código mais organizado, testável e escalável, além de facilitar a evolução do app sem misturar regras de negócio com UI e infraestrutura.
