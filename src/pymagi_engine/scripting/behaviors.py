from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from pymagi_engine.scripting.visual.graph import Graph, Node


@dataclass(slots=True)
class BehaviorInstance:
    id: str
    type: str
    enabled: bool = True
    params: dict[str, Any] = field(default_factory=dict)


def build_behavior_graph(behavior: BehaviorInstance) -> Graph:
    if behavior.type != "AutoMoveBehavior":
        msg = f"Unsupported behavior type: {behavior.type}"
        raise ValueError(msg)
    return build_auto_move_graph(behavior)


def build_auto_move_graph(behavior: BehaviorInstance) -> Graph:
    graph = Graph(name=f"{behavior.type}:{behavior.id}")
    on_update = graph.add_node(Node(id="node_on_update", title="OnUpdate", event="OnUpdate"))
    get_delta = graph.add_node(Node(id="node_get_delta_time", title="GetDeltaTime"))
    move = graph.add_node(
        Node(
            id="node_move_entity",
            title="MoveEntity",
            inputs=[],
            outputs=[],
        )
    )
    graph.connect(on_update, "flow", move, "flow")
    graph.connect(get_delta, "delta_time", move, "delta_time")
    return graph

