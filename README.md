# PYMAGI Engine 2D

Ambiente Python para desenvolver uma engine 2D modular com suporte nativo a visual
scripting.

## Setup

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -e ".[dev]"
```

## Comandos

```powershell
pytest
pymagi-demo
pymagi-window
```

Editor web:

```powershell
cd editor-web
npm install
npm run build
npm start
```

## Estrutura

- `src/pymagi_engine/core`: simulacao, cenas, entidades, componentes e sistemas.
- `src/pymagi_engine/interface`: editor shell e adaptadores de renderizacao.
- `src/pymagi_engine/scripting`: grafo e runtime de visual scripting.
- `src/pymagi_engine/host`: demos executaveis.
- `editor-web`: editor Angular com preview, hierarquia, inspector e bridge mock.
- `project`: dados puros do projeto carregados pela engine e pelo editor.
- `docs/architecture.md`: notas de arquitetura.
- `docs/architecture-decision-protocol.md`: protocolo para mudancas estruturais.

## Ideia Central

O core da engine fica separado da interface. O visual scripting usa grafos orientados
a eventos, com nodes conectados que podem alterar o estado da cena de forma testavel.
Isso cria uma base boa para editor visual, biblioteca de nodes, exportacao/importacao
de grafos e futuros recursos 2.5D/3D.

## Demo Visual

`pymagi-window` abre uma janela Pygame e carrega uma entidade `Player` com
`Sprite2D`. A cena vem de `project/scenes/main_scene.json`, onde a entidade `Square`
tem `Transform`, `Sprite` e `AutoMoveBehavior`. O behavior e compilado para
instrucoes e executado por uma VM simples via `EngineBindings`.

## Regra de Arquitetura

Antes de alterar uma diretriz, fronteira de camada, formato JSON, contrato
editor-engine ou modelo de visual scripting, leia `AI_CONTEXT.MD` e
`docs/architecture-decision-protocol.md`. A mudanca precisa ser explicada e aprovada
pelo usuario antes de ser implementada.
