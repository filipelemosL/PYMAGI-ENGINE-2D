# Project Data Architecture Guidelines

Read this before changing `project` data files or schemas.

## Responsibility

`project` stores user-editable project data:

- `project.json`;
- scenes;
- assets;
- behaviors.

## Rules

- Data must be plain JSON and readable by humans.
- The editor edits this data.
- The engine loads this data and converts it into runtime objects.
- Do not store Python class names as editor contracts unless a stable data type is
  explicitly defined.
- Keep IDs stable so the bridge can update entities, components, and behaviors.

## Initial Scene Shape

The initial scene should support:

- entity `id` and `name`;
- `transform` with x, y, scaleX, scaleY, rotation;
- `sprite` with type, color, width, height, asset;
- behaviors with id, type, enabled, and params.

## Ask Before Changing

Ask for approval before:

- breaking the scene JSON format;
- renaming required behavior or component fields;
- moving runtime-only state into project data;
- making project data depend on Angular-specific display state.

