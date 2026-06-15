# PYMAGI Engine 2D - AI Context

## Objetivo

Criar uma engine 2D em Python com arquitetura modular e suporte nativo a visual
scripting. O foco inicial e ter uma base pequena, testavel e expansivel para editor,
runtime, renderizacao 2D e futuros recursos 2.5D/3D.

A filosofia da engine e aprendizado progressivo: o usuario comeca com behaviors
prontos, depois pode abrir esses behaviors para entender os nodes internos, depois
editar nodes, e futuramente escrever script customizado. A engine deve revelar
complexidade aos poucos, guiada pela curiosidade do usuario.

## Estrutura Atual

- `src/pymagi_engine/core`: nucleo da engine, cenas, entidades, componentes e sistemas.
- `src/pymagi_engine/interface`: camada de editor, shell e adaptadores de renderizacao.
- `src/pymagi_engine/scripting`: runtime de visual scripting e grafo de nodes.
- `src/pymagi_engine/host`: demos executaveis.
- `editor-web`: futura aplicacao Angular do editor, guiada por dados puros.
- `project`: futuros dados editaveis do projeto, como scenes, assets e behaviors.
- `tests`: validacao do loop da engine e do runtime visual.
- `docs/architecture.md`: explicacao curta da arquitetura.
- `docs/architecture-decision-protocol.md`: protocolo obrigatorio para mudancas de arquitetura.

## Direcao Arquitetural

- Manter o core sem dependencia direta de Pygame ou de UI.
- Tratar visual scripting como Behavior -> NodeGraph -> Compiler -> Instruction -> VM.
- Colocar bibliotecas de janela/renderizacao na camada `interface`.
- Reservar espaco para expansao 2D -> 2.5D/3D por adaptadores, sem reescrever o core.
- O editor web nunca deve conhecer classes internas da engine Python.
- O editor manipula dados puros, salva JSON e conversa com a engine por Bridge/API.
- A engine continua sendo a fonte da verdade do runtime.
- O preview web e ferramenta de edicao, nao copia completa da runtime.
- A interface do editor deve ser scene-first: o preview ocupa a tela inteira e
  paineis como propriedades, hierarquia e behaviors aparecem como overlays
  contextuais apenas quando fizerem parte do aprendizado/fluxo atual.
- A primeira camada de aprendizado ao selecionar uma entidade mostra apenas
  propriedades basicas: Nome, Tipo, Posicao X, Posicao Y, Largura, Altura,
  Rotacao e Visivel. Colisao e propriedades avancadas ficam para etapas futuras.
- Animacoes permitidas para o editor ficam em `editor-web/ANIMATIONS`. Antes de
  usar ou criar uma animacao que nao esteja nessa pasta, perguntar ao usuario se
  pode prosseguir e explicar por que as animacoes existentes nao bastam.
- A toolbar do editor deve priorizar dropdowns progressivos. O primeiro dropdown
  ativo e `Add`, com a categoria `Objetos` permitindo adicionar Quadrado, Circulo
  e Triangulo como dados puros da cena.
- A hierarquia deve ser uma aba lateral recolhivel na esquerda, acionada por uma
  seta, exibindo objetos da cena e controle de visibilidade. Ao arrastar objetos
  no scene preview, overlays de UI devem sumir ate o mouse ser liberado.

## Protocolo Obrigatorio de Mudanca Arquitetural

Antes de alterar arquitetura, diretrizes, fronteiras entre camadas, formato JSON,
contrato editor-engine, modelo de visual scripting, compiler, VM ou EngineBindings,
pare e pergunte ao usuario se pode prosseguir.

A pergunta deve explicar:

- o que mudaria;
- por que valeria a pena prosseguir;
- por que talvez nao valha a pena;
- quais arquivos/camadas seriam afetados;
- qual seria a menor alternativa segura.

Sem aprovacao explicita, nao mude a arquitetura nem substitua uma diretriz registrada.

## Proximo Vertical Slice Planejado

1. Engine carrega cena JSON. Implementado.
2. Cena contem uma entidade Square. Implementado.
3. Square tem Transform, Sprite e AutoMoveBehavior. Implementado.
4. AutoMoveBehavior e representado internamente como NodeGraph. Implementado.
5. Compiler transforma NodeGraph em lista linear de instrucoes. Implementado.
6. VM executa instrucoes por evento usando EngineBindings. Implementado.
7. Square continua andando. Implementado.
8. Editor Angular carrega a mesma cena. Implementado via sync de assets.
9. Editor mostra hierarquia, preview e inspector. Implementado.
10. Usuario altera speed/direction do AutoMoveBehavior. Implementado no estado Angular.
11. Editor atualiza/exporta JSON sem acoplar ao runtime Python. Implementado como bridge mock.

## Diretrizes Por Area Critica

Leia estes arquivos antes de mexer nas respectivas areas:

- `src/pymagi_engine/core/ARCHITECTURE.md`
- `src/pymagi_engine/scripting/ARCHITECTURE.md`
- `src/pymagi_engine/interface/ARCHITECTURE.md`
- `src/pymagi_engine/host/ARCHITECTURE.md`
- `editor-web/ARCHITECTURE.md`
- `project/ARCHITECTURE.md`
- `docs/architecture-decision-protocol.md`

## Como Atualizar Este Contexto

Atualize este arquivo sempre que a estrutura, comandos, decisoes de arquitetura ou
fluxos principais mudarem. Registre mudancas relevantes no log abaixo.

## Log de Modificacoes

- 2026-06-14: Toolbar reorganizada com titulo no topo esquerdo, controles abaixo,
  dropdown `Add > Objetos` para Quadrado/Circulo/Triangulo, e botao unico
  Play/Stop com icone textual. Preview Angular e renderer Pygame passam a suportar
  rect, circle e triangle.
- 2026-06-15: Grid do scene preview configurado para ocupar toda a viewport; UI
  reduzida; overlays somem durante drag de objetos; adicionada aba lateral
  `Hierarquia` com seta, selecao por lista e toggle de visibilidade.
- 2026-06-14: Adicionada diretriz de animacoes do editor: usar apenas animacoes
  catalogadas em `editor-web/ANIMATIONS`; qualquer animacao fora da lista exige
  aprovacao previa.
- 2026-06-14: Editor migrado para interface scene-first. O `ScenePreview` ocupa a
  viewport inteira com grid escuro; a toolbar fica sobreposta no topo; ao selecionar
  uma entidade aparece apenas o overlay `Propriedades Basicas`. `Sprite` passou a
  ter `visible` no JSON/model/runtime para controlar exibicao.
- 2026-06-13: Criado `editor-web` Angular 21 com shell de editor, models,
  `SceneService`, `SelectionService`, `AssetService`, `EngineBridgeService`,
  `BehaviorService`, `NodeGraphService`, hierarquia, preview SVG, inspector,
  behavior panel, node panel e asset browser. O editor sincroniza `project/`
  para assets locais antes de build/start e nao importa classes Python.
- 2026-06-13: Implementado vertical slice Python inicial com
  `project/scenes/main_scene.json`, loader JSON, `AutoMoveBehavior`,
  `BehaviorCompiler`, `Instruction`, `VirtualMachine` e `EngineBindings`; demo
  passa a mover o `Square` a partir de dados.
- 2026-06-13: Prompt de evolucao Behavior + Visual Scripting + Angular editor
  incorporado como direcao oficial; adicionadas diretrizes por area critica e
  protocolo obrigatorio de aprovacao antes de mudancas arquiteturais.
- 2026-06-13: Scaffold inicial criado com ambiente Python, engine core, interface,
  visual scripting, demo executavel e testes.
