from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path

from pymagi_engine.core.scene import Scene
from pymagi_engine.core.scene_loader import load_scene_from_file
from pymagi_engine.core.systems import MovementSystem, System
from pymagi_engine.scripting.visual.runtime import VisualScriptRuntime


@dataclass(frozen=True, slots=True)
class EngineConfig:
    title: str = "PYMAGI Engine 2D"
    target_fps: int = 60
    width: int = 1280
    height: int = 720
    dimension_mode: str = "2D-first, 3D-ready"


@dataclass(slots=True)
class Engine:
    config: EngineConfig = field(default_factory=EngineConfig)
    scene: Scene = field(default_factory=lambda: Scene("Main"))
    systems: list[System] = field(default_factory=lambda: [MovementSystem()])
    visual_scripts: VisualScriptRuntime = field(default_factory=VisualScriptRuntime)
    elapsed_time: float = 0.0

    def update(self, delta_time: float) -> None:
        self.elapsed_time += delta_time
        self.visual_scripts.dispatch("tick", {"engine": self, "delta_time": delta_time})
        for system in self.systems:
            system.update(self, delta_time)

    def load_scene(self, scene: Scene) -> None:
        self.scene = scene
        self.visual_scripts.bind_scene(self)

    def load_scene_file(self, path: str | Path) -> None:
        self.load_scene(load_scene_from_file(path))

    def module_report(self) -> list[str]:
        return [
            "Core2D",
            "SceneGraph",
            *(system.name for system in self.systems),
            "VisualScripting",
            "Rendering2D",
            "Rendering3DExpansionSlot",
        ]
