from __future__ import annotations

from pymagi_engine.core.components import Sprite2D
from pymagi_engine.core.engine import Engine


class PygameRenderer2D:
    """Small rendering adapter kept separate from the engine core."""

    def __init__(self, engine: Engine) -> None:
        self.engine = engine

    def render(self, surface: object) -> None:
        import pygame

        surface.fill((15, 23, 42))
        for entity in self.engine.scene.entities:
            sprite = entity.get(Sprite2D)
            if sprite is None:
                continue
            rect = pygame.Rect(
                entity.transform.position.x,
                entity.transform.position.y,
                sprite.size.x,
                sprite.size.y,
            )
            pygame.draw.rect(surface, sprite.color, rect, border_radius=4)

