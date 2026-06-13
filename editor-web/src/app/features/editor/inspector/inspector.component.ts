import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { SceneService } from '../../../core/services/scene.service';

@Component({
  selector: 'pymagi-inspector',
  imports: [FormsModule],
  templateUrl: './inspector.component.html',
  styleUrl: './inspector.component.css',
})
export class InspectorComponent {
  private readonly sceneService = inject(SceneService);

  protected readonly entity = this.sceneService.selectedEntity;

  protected updateName(entityId: string, value: string): void {
    this.sceneService.updateEntityName(entityId, value);
  }

  protected updateTransform(entityId: string, key: 'x' | 'y' | 'scaleX' | 'scaleY' | 'rotation', value: string): void {
    this.sceneService.updateTransform(entityId, key, Number(value));
  }

  protected updateSprite(entityId: string, key: string, value: string): void {
    const numericFields = new Set(['width', 'height']);
    this.sceneService.updateSprite(entityId, key, numericFields.has(key) ? Number(value) : value);
  }
}

