# Host Architecture Guidelines

Read this before changing `src/pymagi_engine/host`.

## Responsibility

`host` owns runnable entry points:

- console demos;
- Pygame window demos;
- future engine server or bridge process;
- small wiring code that composes engine, renderer, scene data, and bridge.

## Rules

- Hosts may depend on many layers because they compose the app.
- Hosts should not become a dumping ground for engine logic.
- Demo code should remain useful as a vertical-slice proof.
- Long-running hosts should expose clean setup functions that tests can run briefly.

## Ask Before Changing

Ask for approval before:

- making a host the only place where scene loading or behavior execution works;
- embedding editor-runtime contracts directly in a demo;
- changing CLI commands used as validation checks.

