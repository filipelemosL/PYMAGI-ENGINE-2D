from pymagi_engine.core.components import Sprite2D
from pymagi_engine.core.engine import Engine
from pymagi_engine.core.scene_loader import load_scene_from_file
from pymagi_engine.core.vector import Vec2
from pymagi_engine.scripting.compiler import BehaviorCompiler
from pymagi_engine.scripting.instructions import Opcode


def test_scene_loader_creates_square_from_project_json() -> None:
    scene = load_scene_from_file("project/scenes/main_scene.json")

    square = scene.find_by_id("square_01")

    assert square is not None
    assert square.name == "Square"
    assert square.transform.position == Vec2(100, 100)
    assert square.get(Sprite2D).color == (255, 0, 0)
    assert square.get(Sprite2D).visible is True
    assert square.behaviors[0].type == "AutoMoveBehavior"
    assert square.behaviors[0].params["speed"] == 120


def test_auto_move_behavior_compiles_to_instruction_list() -> None:
    scene = load_scene_from_file("project/scenes/main_scene.json")
    behavior = scene.find_by_id("square_01").behaviors[0]

    program = BehaviorCompiler().compile(behavior)

    assert [instruction.opcode for instruction in program.instructions] == [
        Opcode.ON_UPDATE,
        Opcode.GET_DELTA_TIME,
        Opcode.GET_BEHAVIOR_PARAM,
        Opcode.GET_BEHAVIOR_PARAM,
        Opcode.MOVE_ENTITY,
    ]


def test_engine_loads_json_and_vm_moves_square() -> None:
    engine = Engine()
    engine.load_scene_file("project/scenes/main_scene.json")
    square = engine.scene.find_by_id("square_01")

    engine.update(0.5)

    assert square.transform.position == Vec2(160, 100)
