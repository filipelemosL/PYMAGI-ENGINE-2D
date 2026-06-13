from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol

from pymagi_engine.core.components import KinematicBody2D


class System(Protocol):
    name: str

    def update(self, world: "WorldContext", delta_time: float) -> None:
        ...


@dataclass(slots=True)
class MovementSystem:
    name: str = "Movement2D"

    def update(self, world: "WorldContext", delta_time: float) -> None:
        for entity in world.scene.entities:
            body = entity.get(KinematicBody2D)
            if body is None:
                continue

            velocity = body.velocity + body.acceleration * delta_time
            if velocity.length() > body.max_speed:
                velocity = velocity.normalized() * body.max_speed

            body.velocity = velocity
            entity.transform.position = entity.transform.position + velocity * delta_time


class WorldContext(Protocol):
    scene: object

