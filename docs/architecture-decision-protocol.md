# Architecture Decision Protocol

This file must be read before any change that can alter the engine architecture,
coding standards, layer boundaries, data format, editor/runtime contract, or visual
scripting execution model.

## Approval Rule

Before changing an architecture rule or coding direction, stop and ask the user for
approval. The proposal must include:

- what will change;
- why it may be worth doing;
- why it may be a bad idea;
- which files or layers are affected;
- whether the change is reversible;
- the smallest safe alternative.

Do not proceed with the change until the user approves it.

## What Counts As Architecture Change

- moving responsibilities between `core`, `scripting`, `interface`, `host`,
  `editor-web`, or `project`;
- making the engine depend on Angular, web editor code, or UI-only concepts;
- making the editor know or instantiate internal Python runtime classes;
- changing scene JSON, behavior JSON, node graph JSON, or bridge message formats;
- changing the visual scripting model from graph -> compiler -> instructions -> VM;
- allowing the VM to bypass `EngineBindings`;
- moving Pygame or rendering adapter code into the deterministic core;
- replacing the data-first editor/runtime contract with direct object coupling.

## Default Direction

Prefer the smallest vertical slice that proves the concept:

Scene JSON -> Entity Data -> AutoMoveBehavior -> NodeGraph -> Compiler ->
Instructions -> VM -> EngineBindings -> square moves.

The editor must operate on pure data. The engine remains the runtime source of
truth. The bridge synchronizes data and commands.

## Current Target Slice

The next major target is:

1. Engine loads a scene from JSON.
2. Scene contains `Square` with Transform, Sprite, and AutoMoveBehavior.
3. AutoMoveBehavior compiles to instructions.
4. VM executes instructions through safe engine bindings.
5. Square continues moving.
6. Angular editor loads the same scene data.
7. Editor preview shows the square and inspector edits behavior parameters.
8. Editor updates or exports JSON without importing Python runtime classes.

