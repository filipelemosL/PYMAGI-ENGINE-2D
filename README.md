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

## Estrutura

- `src/pymagi_engine/core`: simulacao, cenas, entidades, componentes e sistemas.
- `src/pymagi_engine/interface`: editor shell e adaptadores de renderizacao.
- `src/pymagi_engine/scripting`: grafo e runtime de visual scripting.
- `src/pymagi_engine/host`: demos executaveis.
- `docs/architecture.md`: notas de arquitetura.

## Ideia Central

O core da engine fica separado da interface. O visual scripting usa grafos orientados
a eventos, com nodes conectados que podem alterar o estado da cena de forma testavel.
Isso cria uma base boa para editor visual, biblioteca de nodes, exportacao/importacao
de grafos e futuros recursos 2.5D/3D.

## Demo Visual

`pymagi-window` abre uma janela Pygame e carrega uma entidade `Player` com
`Sprite2D`. O grafo de visual scripting `Player Motion` roda no evento `tick` e
altera a velocidade da entidade antes do sistema de movimento atualizar a cena.
