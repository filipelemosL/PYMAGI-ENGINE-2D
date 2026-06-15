import { Component, computed, inject, OnInit, signal } from '@angular/core';

import { BasicPropertiesComponent } from './features/editor/basic-properties/basic-properties.component';
import { SceneOutlineComponent } from './features/editor/scene-outline/scene-outline.component';
import { ScenePreviewComponent } from './features/editor/scene-preview/scene-preview.component';
import { EngineBridgeService } from './core/engine-bridge/engine-bridge.service';
import { EditorInteractionService } from './core/services/editor-interaction.service';
import { SceneObjectKind, SceneService } from './core/services/scene.service';

@Component({
  selector: 'pymagi-root',
  imports: [BasicPropertiesComponent, SceneOutlineComponent, ScenePreviewComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly bridge = inject(EngineBridgeService);
  private readonly sceneService = inject(SceneService);
  protected readonly interaction = inject(EditorInteractionService);

  protected readonly scene = this.sceneService.currentScene;
  protected readonly isPlaying = this.bridge.isPlaying;
  protected readonly title = computed(() => this.scene()?.name ?? 'PYMAGI Editor');
  protected readonly addMenuOpen = signal(false);

  async ngOnInit(): Promise<void> {
    await this.sceneService.loadDefaultScene();
  }

  protected togglePlay(): void {
    if (this.isPlaying()) {
      this.bridge.stop();
      return;
    }
    this.bridge.play();
  }

  protected toggleAddMenu(): void {
    this.addMenuOpen.update((open) => !open);
  }

  protected addObject(kind: SceneObjectKind): void {
    this.sceneService.addEntity(kind);
    this.addMenuOpen.set(false);
  }

  protected async save(): Promise<void> {
    await this.sceneService.saveScene();
  }
}
