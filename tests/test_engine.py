from pymagi_engine.core.components import KinematicBody2D
from pymagi_engine.core.engine import Engine
from pymagi_engine.core.vector import Vec2


def test_movement_system_updates_entity_position() -> None:
    engine = Engine()
    entity = engine.scene.create_entity("Runner")
    entity.add(KinematicBody2D(velocity=Vec2(10.0, 0.0)))

    engine.update(0.5)

    assert entity.transform.position == Vec2(5.0, 0.0)


def test_engine_reports_visual_scripting_and_expansion_slot() -> None:
    engine = Engine()

    assert "VisualScripting" in engine.module_report()
    assert "Rendering3DExpansionSlot" in engine.module_report()

