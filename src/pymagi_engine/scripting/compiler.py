from __future__ import annotations

from pymagi_engine.scripting.behaviors import BehaviorInstance, build_behavior_graph
from pymagi_engine.scripting.instructions import BehaviorProgram, Instruction, Opcode


class BehaviorCompiler:
    def compile(self, behavior: BehaviorInstance) -> BehaviorProgram:
        graph = build_behavior_graph(behavior)
        if behavior.type != "AutoMoveBehavior":
            msg = f"No compiler registered for behavior type: {behavior.type}"
            raise ValueError(msg)

        node_types = {node.title for node in graph.nodes.values()}
        required_nodes = {"OnUpdate", "GetDeltaTime", "MoveEntity"}
        if not required_nodes.issubset(node_types):
            msg = f"AutoMoveBehavior graph missing required nodes: {required_nodes - node_types}"
            raise ValueError(msg)

        return BehaviorProgram(
            behavior_id=behavior.id,
            behavior_type=behavior.type,
            event="tick",
            instructions=(
                Instruction(Opcode.ON_UPDATE),
                Instruction(Opcode.GET_DELTA_TIME),
                Instruction(Opcode.GET_BEHAVIOR_PARAM, {"name": "speed"}),
                Instruction(Opcode.GET_BEHAVIOR_PARAM, {"name": "direction"}),
                Instruction(Opcode.MOVE_ENTITY),
            ),
        )

