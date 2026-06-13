from __future__ import annotations

from pymagi_engine.core.engine import Engine, EngineConfig
from pymagi_engine.interface.editor import EditorShell


DEFAULT_SCENE_PATH = "project/scenes/main_scene.json"


def build_demo_engine() -> Engine:
    engine = Engine(EngineConfig(title="PYMAGI Engine 2D Lab"))
    engine.load_scene_file(DEFAULT_SCENE_PATH)
    return engine


def main() -> None:
    engine = build_demo_engine()
    editor = EditorShell(engine)
    print(editor.status())
    engine.update(1 / engine.config.target_fps)
    square = engine.scene.entities[0]
    print(
        "AutoMoveBehavior VM tick applied: "
        f"{square.name} position=({square.transform.position.x:.2f}, "
        f"{square.transform.position.y:.2f})"
    )


if __name__ == "__main__":
    main()
