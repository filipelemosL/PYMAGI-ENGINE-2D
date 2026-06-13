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

Visual scripting is modeled as event-driven graphs. Event nodes such as `On Tick`
start execution, links decide flow, and connected nodes mutate engine state through
explicit handlers. This keeps the graph serializable and editor-friendly while still
being easy to test with normal Python.

Planned growth:

- typed pins with validation and automatic editor hints;
- node library grouped by scene, movement, input, physics, animation, and AI;
- JSON graph import/export;
- live graph execution overlay in the editor;
- sandboxed user-authored Python nodes.

## 3D Expansion Slot

This project is 2D-first, but the core exposes a `Rendering3DExpansionSlot` module
marker so later 2.5D/3D work can be introduced through adapters instead of a rewrite.

