# PYMAGI Engine 2D - AI Context

## Objetivo

Criar uma engine 2D em Python com arquitetura modular e suporte nativo a visual
scripting. O foco inicial e ter uma base pequena, testavel e expansivel para editor,
runtime, renderizacao 2D e futuros recursos 2.5D/3D.

## Estrutura Atual

- `src/pymagi_engine/core`: nucleo da engine, cenas, entidades, componentes e sistemas.
- `src/pymagi_engine/interface`: camada de editor, shell e adaptadores de renderizacao.
- `src/pymagi_engine/scripting`: runtime de visual scripting e grafo de nodes.
- `src/pymagi_engine/host`: demos executaveis.
- `tests`: validacao do loop da engine e do runtime visual.
- `docs/architecture.md`: explicacao curta da arquitetura.

## Direcao Arquitetural

- Manter o core sem dependencia direta de Pygame ou de UI.
- Tratar visual scripting como grafo orientado a eventos, com nodes testaveis em Python.
- Colocar bibliotecas de janela/renderizacao na camada `interface`.
- Reservar espaco para expansao 2D -> 2.5D/3D por adaptadores, sem reescrever o core.

## Como Atualizar Este Contexto

Atualize este arquivo sempre que a estrutura, comandos, decisoes de arquitetura ou
fluxos principais mudarem. Registre mudancas relevantes no log abaixo.

## Log de Modificacoes

- 2026-06-13: Scaffold inicial criado com ambiente Python, engine core, interface,
  visual scripting, demo executavel e testes.

