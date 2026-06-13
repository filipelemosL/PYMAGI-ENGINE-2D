from __future__ import annotations

from dataclasses import dataclass
from enum import StrEnum
from typing import Any


class Opcode(StrEnum):
    ON_UPDATE = "ON_UPDATE"
    GET_DELTA_TIME = "GET_DELTA_TIME"
    GET_BEHAVIOR_PARAM = "GET_BEHAVIOR_PARAM"
    MOVE_ENTITY = "MOVE_ENTITY"
    LOG = "LOG"


@dataclass(frozen=True, slots=True)
class Instruction:
    opcode: Opcode
    args: dict[str, Any] | None = None


@dataclass(frozen=True, slots=True)
class BehaviorProgram:
    behavior_id: str
    behavior_type: str
    event: str
    instructions: tuple[Instruction, ...]

