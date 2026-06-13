# Scripting Architecture Guidelines

Read this before changing `src/pymagi_engine/scripting`.

## Responsibility

`scripting` owns behavior authoring and execution infrastructure:

- behavior definitions;
- node graph data;
- compiler from graph to instructions;
- instruction model;
- virtual machine;
- engine bindings exposed to scripts.

## Rules

- Do not turn the current MVP into a full Blueprint clone.
- Keep visual scripting progressive: beginner behavior params first, nodes later,
  custom code later.
- The preferred execution path is graph -> compiler -> instructions -> VM.
- The VM must call safe `EngineBindings`; it must not freely mutate engine internals.
- Node graph structures should be serializable and editor-friendly.
- New nodes must be grouped by category: Events, Actions, Conditions, Values,
  Movement/Physics, Scene, or Debug.

## Ask Before Changing

Ask for approval before:

- removing the compiler or VM boundary;
- allowing nodes to directly own UI/editor behavior;
- making the editor's visual format the runtime execution format;
- changing opcode or instruction format in a way that breaks existing behaviors;
- adding script execution that can bypass engine bindings.

