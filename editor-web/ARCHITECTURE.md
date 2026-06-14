# Editor Web Architecture Guidelines

Read this before creating or changing `editor-web`.

## Responsibility

`editor-web` will contain the Angular editor:

- scene hierarchy;
- 2D preview for editing;
- inspector;
- asset browser;
- behavior panel;
- initial node panel;
- bridge services.

## Critical Rule

The Angular editor must not know Python runtime classes or instantiate real engine
objects directly. It edits pure data and sends commands through a bridge.

## Correct Boundary

- Scene Data: pure JSON.
- Runtime: executes data.
- Editor: edits data.
- Bridge/API: synchronizes data and commands.

## Required Services

Use Angular services instead of raw coupling spread across components:

- `SceneService`;
- `SelectionService`;
- `AssetService`;
- `EngineBridgeService`;
- `BehaviorService`;
- `NodeGraphService`.

## Animation Rules

Allowed editor animations live in `editor-web/ANIMATIONS`.

Before adding or using an animation that is not listed in that folder, ask the user
for approval. The request must explain:

- what animation would be added;
- where it would be used;
- why the existing animation list is not enough;
- whether the interaction still supports progressive learning instead of visual noise.

Prefer reusing the existing animation samples before creating new motion patterns.
Current catalog intent:

- `panel-from-bottom`: panels fixed to the bottom edge.
- `panel-from-top`: panels fixed to the top edge.
- `panel-from-left`: panels fixed to the left edge.
- `panel-from-right`: panels fixed to the right edge.
- `appear-center`: contextual elements that appear near the middle of the scene.

## Ask Before Changing

Ask for approval before:

- importing runtime internals into Angular;
- duplicating gameplay logic in the preview;
- making WebSocket/HTTP calls directly from many components;
- changing the bridge message format;
- making the editor the runtime source of truth.
- using an animation that is not available in `editor-web/ANIMATIONS`.
