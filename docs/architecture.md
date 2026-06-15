# PYMAGI Engine 2D Architecture

PYMAGI starts as a Python 2D engine with a strict separation between simulation,
editor/interface, and visual scripting. The current scaffold is intentionally small,
but each layer already has a clear expansion point.

## Layers

- `core`: deterministic scene, entities, components, systems, vectors, and engine loop.
- `interface`: editor shell and rendering adapters. Pygame lives here, not in the core.
- `scripting`: visual graph model, event dispatch, node handlers, and graph memory.
- `host`: executable demos and future launchers.

## Visual Scripting Direction

Visual scripting must evolve through a clear runtime path:

Behavior -> NodeGraph -> Compiler -> Instruction list -> VirtualMachine ->
EngineBindings.

Event nodes such as `OnUpdate` start execution, links describe flow/data
relationships, the compiler creates a simple linear instruction list, and the VM
calls safe engine bindings. The VM should not freely mutate engine internals.

Planned growth:

- typed pins with validation and automatic editor hints;
- node library grouped by scene, movement, input, physics, animation, and AI;
- JSON graph import/export;
- live graph execution overlay in the editor;
- sandboxed user-authored Python nodes.

## Editor And Runtime Boundary

The future Angular editor in `editor-web` must not import Python runtime internals,
instantiate engine classes, or manipulate real runtime objects directly.

Correct separation:

- Scene Data: pure JSON.
- Runtime: executes data.
- Editor: modifies data.
- Bridge/API: synchronizes data and runtime commands.

The web preview is an editing tool. The engine remains the source of truth for
runtime behavior.

## Progressive Editor Interface

The editor interface is scene-first. The scene preview occupies the whole viewport,
and editor controls appear as contextual overlays above it. The first selection
overlay only exposes basic entity properties: name, type, position, size, rotation,
and visibility. Advanced panels such as collision, behavior graphs, assets, and
hierarchy should be introduced later only when the workflow needs them.

Editor animations must come from `editor-web/ANIMATIONS`. If a needed animation is
not listed there, ask the user before adding or using it, and explain why the
existing animation catalog is not enough.

The toolbar should grow through progressive dropdowns. The first active dropdown is
`Add`, starting with `Objetos`: square, circle, and triangle. These objects are
created as pure scene data and rendered by the preview.

Scene hierarchy is a left-side collapsible overlay opened by an arrow. It lists
scene objects, supports selection from the tree, and exposes visibility toggles.
During object dragging in the scene preview, editor overlays should hide until the
pointer is released so scene manipulation stays unobstructed.

## Architecture Change Protocol

Before changing layer boundaries, data contracts, visual scripting execution, VM
rules, bridge message shape, or code standards, read
`docs/architecture-decision-protocol.md` and ask the user for approval. The request
must explain why to proceed and why not to proceed.

## Next Vertical Slice

The current implementation keeps the moving square working while moving the logic
into an `AutoMoveBehavior` loaded from JSON:

1. Load scene JSON.
2. Create runtime entity with Transform, Sprite, and AutoMoveBehavior.
3. Compile the behavior graph into instructions.
4. Execute it through the VM and EngineBindings.
5. Prepare Angular editor data services, preview, inspector, and mock bridge.

Items 1-5 are implemented as the current vertical slice. The editor uses a synced
asset copy of `project/` at build/start time, while `project/` remains the source
of truth for editable scene data.

## 3D Expansion Slot

This project is 2D-first, but the core exposes a `Rendering3DExpansionSlot` module
marker so later 2.5D/3D work can be introduced through adapters instead of a rewrite.
