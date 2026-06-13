# Interface Architecture Guidelines

Read this before changing `src/pymagi_engine/interface`.

## Responsibility

`interface` owns runtime-facing adapters:

- Pygame rendering;
- editor shell status;
- future local preview or debug adapters;
- adapter code that depends on external UI/window libraries.

## Rules

- Keep adapters outside `core`.
- Rendering reads runtime state and draws it; it should not own gameplay rules.
- Pygame-specific code belongs here or in `host`, not in the engine core.
- The web editor preview is a separate editing tool and must not become the runtime.

## Ask Before Changing

Ask for approval before:

- moving Pygame imports into `core`;
- adding game behavior to renderers;
- making renderer state the source of truth;
- coupling this layer directly to Angular internals.

