# Core Architecture Guidelines

Read this before changing `src/pymagi_engine/core`.

## Responsibility

`core` owns the deterministic runtime model:

- engine loop;
- scenes and entities;
- runtime components;
- systems;
- scene loading from data;
- behavior attachment at runtime.

## Rules

- The core must not depend on Angular, editor UI, browser APIs, or web preview code.
- The core must not depend directly on Pygame rendering details.
- Scene data may be loaded into runtime objects, but editor data structures should
  remain serializable and independent.
- Runtime classes should expose clear behavior, not editor-specific convenience hacks.
- Keep the code didactic: small dataclasses, clear names, narrow systems.

## Ask Before Changing

Ask for approval before:

- changing the scene/entity/component model;
- replacing the system update order;
- moving renderer or editor concerns into core;
- changing the JSON-to-runtime loading contract;
- making behaviors execute without the compiler/VM path once that path exists.

