from __future__ import annotations

from dataclasses import dataclass

from pymagi_engine.core.engine import Engine


@dataclass(slots=True)
class EditorShell:
    engine: Engine

    def status(self) -> str:
        modules = ", ".join(self.engine.module_report())
        return f"{self.engine.config.title} | scene={self.engine.scene.name} | modules={modules}"

