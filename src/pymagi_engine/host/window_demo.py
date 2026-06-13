from __future__ import annotations

from pymagi_engine.host.demo import build_demo_engine
from pymagi_engine.interface.pygame_renderer import PygameRenderer2D


def run_window(max_frames: int | None = None) -> None:
    import pygame

    engine = build_demo_engine()
    renderer = PygameRenderer2D(engine)

    pygame.init()
    screen = pygame.display.set_mode((engine.config.width, engine.config.height))
    pygame.display.set_caption(engine.config.title)
    clock = pygame.time.Clock()

    running = True
    frame_count = 0
    while running:
        delta_time = clock.tick(engine.config.target_fps) / 1000

        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        engine.update(delta_time)
        renderer.render(screen)
        pygame.display.flip()

        frame_count += 1
        if max_frames is not None and frame_count >= max_frames:
            running = False

    pygame.quit()


def main() -> None:
    run_window()


if __name__ == "__main__":
    main()

