from __future__ import annotations

from pymagi_engine.core.components import KinematicBody2D, Sprite2D
from pymagi_engine.core.engine import Engine, EngineConfig
from pymagi_engine.core.vector import Vec2
from pymagi_engine.interface.editor import EditorShell
from pymagi_engine.scripting.visual.graph import Graph
from pymagi_engine.scripting.visual.nodes import on_tick, set_velocity_x


def build_demo_engine() -> Engine:
    engine = Engine(EngineConfig(title="PYMAGI Engine 2D Lab"))
    player = engine.scene.create_entity("Player")
    player.transform.position = Vec2(120.0, 160.0)
    player.add(Sprite2D())
    player.add(KinematicBody2D())

    graph = Graph("Player Motion")
    tick = graph.add_node(on_tick())
    move = graph.add_node(set_velocity_x("Player", 96.0))
    graph.connect(tick, "delta_time", move, "x_velocity")
    engine.visual_scripts.register(graph)
    return engine


def main() -> None:
    engine = build_demo_engine()
    editor = EditorShell(engine)
    print(editor.status())
    engine.update(1 / engine.config.target_fps)
    player = engine.scene.entities[0]
    print(
        "Visual scripting tick applied: "
        f"{player.name} position=({player.transform.position.x:.2f}, "
        f"{player.transform.position.y:.2f})"
    )


if __name__ == "__main__":
    main()

