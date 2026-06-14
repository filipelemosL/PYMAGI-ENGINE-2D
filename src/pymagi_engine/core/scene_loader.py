from __future__ import annotations

import json
from pathlib import Path
from typing import Any

from pymagi_engine.core.components import Sprite2D, Transform2D
from pymagi_engine.core.scene import Entity, Scene
from pymagi_engine.core.vector import Vec2
from pymagi_engine.scripting.behaviors import BehaviorInstance


def load_scene_from_file(path: str | Path) -> Scene:
    scene_path = Path(path)
    return load_scene_from_data(json.loads(scene_path.read_text(encoding="utf-8")))


def load_scene_from_data(data: dict[str, Any]) -> Scene:
    scene = Scene(id=str(data["id"]), name=str(data["name"]))
    for entity_data in data.get("entities", []):
        scene.entities.append(_load_entity(entity_data))
    return scene


def _load_entity(data: dict[str, Any]) -> Entity:
    entity = Entity(id=str(data["id"]), name=str(data["name"]))
    components = data.get("components", {})

    if "transform" in components:
        entity.transform = _load_transform(components["transform"])

    if "sprite" in components:
        entity.add(_load_sprite(components["sprite"]))

    for behavior_data in data.get("behaviors", []):
        entity.behaviors.append(
            BehaviorInstance(
                id=str(behavior_data["id"]),
                type=str(behavior_data["type"]),
                enabled=bool(behavior_data.get("enabled", True)),
                params=dict(behavior_data.get("params", {})),
            )
        )

    return entity


def _load_transform(data: dict[str, Any]) -> Transform2D:
    return Transform2D(
        position=Vec2(float(data.get("x", 0)), float(data.get("y", 0))),
        scale=Vec2(float(data.get("scaleX", 1)), float(data.get("scaleY", 1))),
        rotation=float(data.get("rotation", 0)),
    )


def _load_sprite(data: dict[str, Any]) -> Sprite2D:
    return Sprite2D(
        sprite_type=str(data.get("type", "rect")),
        color=_hex_to_rgb(str(data.get("color", "#14b8a6"))),
        size=Vec2(float(data.get("width", 32)), float(data.get("height", 32))),
        visible=bool(data.get("visible", True)),
        asset=data.get("asset"),
    )


def _hex_to_rgb(value: str) -> tuple[int, int, int]:
    normalized = value.removeprefix("#")
    if len(normalized) != 6:
        msg = f"Expected #RRGGBB color, got {value!r}"
        raise ValueError(msg)
    return (
        int(normalized[0:2], 16),
        int(normalized[2:4], 16),
        int(normalized[4:6], 16),
    )
