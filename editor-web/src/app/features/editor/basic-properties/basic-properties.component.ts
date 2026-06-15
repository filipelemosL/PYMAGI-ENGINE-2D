import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { EditorInteractionService } from '../../../core/services/editor-interaction.service';
import { SceneService } from '../../../core/services/scene.service';

@Component({
  selector: 'pymagi-basic-properties',
  imports: [FormsModule],
  templateUrl: './basic-properties.component.html',
  styleUrl: './basic-properties.component.css',
})
export class BasicPropertiesComponent {
  private readonly sceneService = inject(SceneService);
  protected readonly interaction = inject(EditorInteractionService);

  protected readonly entity = this.sceneService.selectedEntity;

  protected updateName(entityId: string, value: string): void {
    this.sceneService.updateEntityName(entityId, value);
  }

  protected updateType(entityId: string, value: 'rect' | 'circle' | 'triangle' | 'sprite'): void {
    this.sceneService.updateSprite(entityId, 'type', value);
  }

  protected updateTransform(
    entityId: string,
    key: 'x' | 'y' | 'rotation',
    value: string | number,
  ): void {
    this.sceneService.updateTransform(entityId, key, Number(value));
  }

  protected updateSize(entityId: string, key: 'width' | 'height', value: string | number): void {
    this.sceneService.updateSprite(entityId, key, Number(value));
  }

  protected updateVisible(entityId: string, value: boolean): void {
    this.sceneService.updateSprite(entityId, 'visible', value);
  }
}
