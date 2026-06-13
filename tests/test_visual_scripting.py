from pymagi_engine.core.components import KinematicBody2D
from pymagi_engine.core.engine import Engine
from pymagi_engine.scripting.visual.graph import Graph
from pymagi_engine.scripting.visual.nodes import on_tick, remember_value, set_velocity_x


def test_visual_graph_dispatches_from_event_to_connected_nodes() -> None:
    engine = Engine()
    player = engine.scene.create_entity("Player")

    graph = Graph("Player Behavior")
    tick = graph.add_node(on_tick())
    velocity = graph.add_node(set_velocity_x("Player", 42.0))
    graph.connect(tick, "delta_time", velocity, "x_velocity")
    engine.visual_scripts.register(graph)

    engine.update(0.016)

    body = player.get(KinematicBody2D)
    assert body is not None
    assert body.velocity.x == 42.0


def test_visual_runtime_has_graph_memory_for_stateful_nodes() -> None:
    engine = Engine()
    graph = Graph("Memory")
    tick = graph.add_node(on_tick())
    remember = graph.add_node(remember_value("mode", "prototype"))
    graph.connect(tick, "delta_time", remember, "value")
    engine.visual_scripts.register(graph)

    engine.update(0.016)

    assert engine.visual_scripts.memory["mode"] == "prototype"

