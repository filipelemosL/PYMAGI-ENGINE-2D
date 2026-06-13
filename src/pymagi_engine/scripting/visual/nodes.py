from __future__ import annotations

from pymagi_engine.core.components import KinematicBody2D
from pymagi_engine.core.vector import Vec2
from pymagi_engine.scripting.visual.graph import ExecutionContext, Node, Pin


def on_tick() -> Node:
    return Node(title="On Tick", event="tick", outputs=[Pin("delta_time", float)])


def set_velocity_x(entity_name: str, x_velocity: float) -> Node:
    def handler(context: ExecutionContext) -> dict[str, object]:
        engine = context.event_payload["engine"]
        for entity in engine.scene.entities:
            if entity.name != entity_name:
                continue
            body = entity.get(KinematicBody2D) or entity.add(KinematicBody2D())
            body.velocity = Vec2(x_velocity, body.velocity.y)
            return {"entity": entity}
        return {}

    return Node(
        title=f"Set {entity_name} X Velocity",
        inputs=[Pin("entity_name", str), Pin("x_velocity", float)],
        outputs=[Pin("entity", object)],
        handler=handler,
    )


def remember_value(key: str, value: object) -> Node:
    def handler(context: ExecutionContext) -> dict[str, object]:
        context.memory[key] = value
        return {key: value}

    return Node(title=f"Remember {key}", inputs=[Pin("value", object)], handler=handler)

