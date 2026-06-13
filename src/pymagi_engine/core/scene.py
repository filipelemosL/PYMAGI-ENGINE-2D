from __future__ import annotations

from dataclasses import dataclass, field
from itertools import count
from typing import Any

from pymagi_engine.core.components import Transform2D


_entity_ids = count(1)


@dataclass(slots=True)
class Entity:
    name: str
    id: int = field(default_factory=lambda: next(_entity_ids))
    transform: Transform2D = field(default_factory=Transform2D)
    components: dict[type, Any] = field(default_factory=dict)
    tags: set[str] = field(default_factory=set)

    def add(self, component: Any) -> Any:
        self.components[type(component)] = component
        return component

    def get(self, component_type: type) -> Any | None:
        return self.components.get(component_type)


@dataclass(slots=True)
class Scene:
    name: str
    entities: list[Entity] = field(default_factory=list)

    def create_entity(self, name: str) -> Entity:
        entity = Entity(name=name)
        self.entities.append(entity)
        return entity

    def find_by_tag(self, tag: str) -> list[Entity]:
        return [entity for entity in self.entities if tag in entity.tags]

