from __future__ import annotations

from dataclasses import dataclass
from typing import Any

from pymagi_engine.core.vector import Vec2


@dataclass(slots=True)
class EngineBindings:
    engine: Any

    def move_entity(
        self,
        entity_id: str,
        direction: dict[str, Any] | Vec2,
        speed: float,
        delta_time: float,
    ) -> None:
        entity = self.engine.scene.find_by_id(entity_id)
        if entity is None:
            return
        direction_vector = self._direction_to_vec2(direction).normalized()
        entity.transform.position = entity.transform.position + direction_vector * speed * delta_time

    def set_position(self, entity_id: str, x: float, y: float) -> None:
        entity = self.engine.scene.find_by_id(entity_id)
        if entity is None:
            return
        entity.transform.position = Vec2(x, y)

    def log(self, message: object) -> None:
        print(f"[PYMAGI VM] {message}")

    def _direction_to_vec2(self, direction: dict[str, Any] | Vec2) -> Vec2:
        if isinstance(direction, Vec2):
            return direction
        return Vec2(float(direction.get("x", 0)), float(direction.get("y", 0)))

