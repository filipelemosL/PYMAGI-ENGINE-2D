from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from pymagi_engine.scripting.bindings import EngineBindings
from pymagi_engine.scripting.compiler import BehaviorCompiler
from pymagi_engine.scripting.instructions import BehaviorProgram
from pymagi_engine.scripting.vm import VirtualMachine
from pymagi_engine.scripting.visual.graph import ExecutionContext, Graph, Node


@dataclass(slots=True)
class VisualScriptRuntime:
    graphs: list[Graph] = field(default_factory=list)
    behavior_programs: dict[tuple[str, str], BehaviorProgram] = field(default_factory=dict)
    memory: dict[str, Any] = field(default_factory=dict)
    compiler: BehaviorCompiler = field(default_factory=BehaviorCompiler)

    def register(self, graph: Graph) -> Graph:
        self.graphs.append(graph)
        return graph

    def dispatch(self, event_name: str, payload: dict[str, Any]) -> list[dict[str, Any]]:
        outputs: list[dict[str, Any]] = []
        self._dispatch_behavior_programs(event_name, payload)
        for graph in self.graphs:
            for event_node in graph.event_nodes(event_name):
                outputs.extend(self._run_from_event(graph, event_node, payload))
        return outputs

    def bind_scene(self, engine: Any) -> None:
        self.behavior_programs.clear()
        for entity in engine.scene.entities:
            for behavior in entity.behaviors:
                if not behavior.enabled:
                    continue
                program = self.compiler.compile(behavior)
                self.behavior_programs[(entity.id, behavior.id)] = program

    def _dispatch_behavior_programs(self, event_name: str, payload: dict[str, Any]) -> None:
        engine = payload.get("engine")
        if engine is None:
            return

        vm = VirtualMachine(EngineBindings(engine))
        for entity in engine.scene.entities:
            for behavior in entity.behaviors:
                if not behavior.enabled:
                    continue
                program = self.behavior_programs.get((entity.id, behavior.id))
                if program is None:
                    program = self.compiler.compile(behavior)
                    self.behavior_programs[(entity.id, behavior.id)] = program
                if program.event == event_name:
                    vm.execute(program, behavior, entity.id, payload)

    def _run_from_event(
        self, graph: Graph, event_node: Node, payload: dict[str, Any]
    ) -> list[dict[str, Any]]:
        results: list[dict[str, Any]] = []
        visited: set[str] = {event_node.id}
        queue = [
            graph.nodes[link.target_node_id]
            for link in graph.links
            if link.source_node_id == event_node.id
        ]

        while queue:
            node = queue.pop(0)
            if node.id in visited:
                continue
            visited.add(node.id)

            if node.handler is not None:
                context = ExecutionContext(graph, node, payload, self.memory)
                result = node.handler(context) or {}
                results.append(result)

            queue.extend(
                graph.nodes[link.target_node_id]
                for link in graph.links
                if link.source_node_id == node.id and link.target_node_id not in visited
            )

        return results
