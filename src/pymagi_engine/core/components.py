from __future__ import annotations

from dataclasses import dataclass

from pymagi_engine.core.vector import Vec2


@dataclass(slots=True)
class Transform2D:
    position: Vec2 = Vec2()
    rotation: float = 0.0
    scale: Vec2 = Vec2(1.0, 1.0)


@dataclass(slots=True)
class Sprite2D:
    sprite_type: str = "rect"
    color: tuple[int, int, int] = (20, 184, 166)
    size: Vec2 = Vec2(32.0, 32.0)
    visible: bool = True
    asset: str | None = None


@dataclass(slots=True)
class KinematicBody2D:
    velocity: Vec2 = Vec2()
    acceleration: Vec2 = Vec2()
    max_speed: float = 480.0
