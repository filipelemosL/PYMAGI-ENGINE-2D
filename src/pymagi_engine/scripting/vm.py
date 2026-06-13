from __future__ import annotations

from dataclasses import dataclass, field
from typing import Any

from pymagi_engine.scripting.behaviors import BehaviorInstance
from pymagi_engine.scripting.bindings import EngineBindings
from pymagi_engine.scripting.instructions import BehaviorProgram, Opcode


@dataclass(slots=True)
class VirtualMachine:
    bindings: EngineBindings
    registers: dict[str, Any] = field(default_factory=dict)

    def execute(
        self,
        program: BehaviorProgram,
        behavior: BehaviorInstance,
        entity_id: str,
        event_payload: dict[str, Any],
    ) -> None:
        self.registers.clear()
        for instruction in program.instructions:
            args = instruction.args or {}
            match instruction.opcode:
                case Opcode.ON_UPDATE:
                    continue
                case Opcode.GET_DELTA_TIME:
                    self.registers["delta_time"] = float(event_payload.get("delta_time", 0))
                case Opcode.GET_BEHAVIOR_PARAM:
                    name = str(args["name"])
                    self.registers[name] = behavior.params.get(name)
                case Opcode.MOVE_ENTITY:
                    self.bindings.move_entity(
                        entity_id=entity_id,
                        direction=self.registers.get("direction", {"x": 0, "y": 0}),
                        speed=float(self.registers.get("speed", 0)),
                        delta_time=float(self.registers.get("delta_time", 0)),
                    )
                case Opcode.LOG:
                    self.bindings.log(args.get("message", ""))

