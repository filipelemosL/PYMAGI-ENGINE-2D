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

## Ask Before Changing

Ask for approval before:

- importing runtime internals into Angular;
- duplicating gameplay logic in the preview;
- making WebSocket/HTTP calls directly from many components;
- changing the bridge message format;
- making the editor the runtime source of truth.

