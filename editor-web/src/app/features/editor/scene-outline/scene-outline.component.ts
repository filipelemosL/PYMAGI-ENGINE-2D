import { Component, inject, signal } from '@angular/core';

import { Entity } from '../../../core/models/scene.model';
import { EditorInteractionService } from '../../../core/services/editor-interaction.service';
import { SceneService } from '../../../core/services/scene.service';
import { SelectionService } from '../../../core/services/selection.service';

@Component({
  selector: 'pymagi-scene-outline',
  templateUrl: './scene-outline.component.html',
  styleUrl: './scene-outline.component.css',
})
export class SceneOutlineComponent {
  private readonly sceneService = inject(SceneService);
  private readonly selection = inject(SelectionService);
  protected readonly interaction = inject(EditorInteractionService);

  protected readonly open = signal(false);
  protected readonly scene = this.sceneService.currentScene;
  protected readonly selectedEntityId = this.selection.selectedEntityId;

  protected toggleOpen(): void {
    this.open.update((value) => !value);
  }

  protected select(entityId: string): void {
    this.sceneService.selectEntity(entityId);
  }

  protected isVisible(entity: Entity): boolean {
    return entity.components.sprite?.visible ?? true;
  }

  protected toggleVisible(entity: Entity, event: MouseEvent): void {
    event.stopPropagation();
    this.sceneService.updateSprite(entity.id, 'visible', !this.isVisible(entity));
  }
}

