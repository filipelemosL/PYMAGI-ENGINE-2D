from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any, Callable
from uuid import uuid4


NodeHandler = Callable[["ExecutionContext"], dict[str, Any] | None]


@dataclass(frozen=True, slots=True)
class Pin:
    name: str
    value_type: type = object


@dataclass(slots=True)
class Node:
    title: str
    event: str | None = None
    inputs: list[Pin] = field(default_factory=list)
    outputs: list[Pin] = field(default_factory=list)
    handler: NodeHandler | None = None
    id: str = field(default_factory=lambda: uuid4().hex)


@dataclass(frozen=True, slots=True)
class Link:
    source_node_id: str
    source_pin: str
    target_node_id: str
    target_pin: str


@dataclass(slots=True)
class Graph:
    name: str
    nodes: dict[str, Node] = field(default_factory=dict)
    links: list[Link] = field(default_factory=list)

    def add_node(self, node: Node) -> Node:
        self.nodes[node.id] = node
        return node

    def connect(self, source: Node, source_pin: str, target: Node, target_pin: str) -> None:
        self.links.append(Link(source.id, source_pin, target.id, target_pin))

    def event_nodes(self, event_name: str) -> list[Node]:
        return [node for node in self.nodes.values() if node.event == event_name]


@dataclass(slots=True)
class ExecutionContext:
    graph: Graph
    node: Node
    event_payload: dict[str, Any]
    memory: dict[str, Any]

