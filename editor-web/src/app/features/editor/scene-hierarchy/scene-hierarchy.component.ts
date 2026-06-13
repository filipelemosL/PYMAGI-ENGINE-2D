import { Component, inject } from '@angular/core';

import { SceneService } from '../../../core/services/scene.service';
import { SelectionService } from '../../../core/services/selection.service';

@Component({
  selector: 'pymagi-scene-hierarchy',
  templateUrl: './scene-hierarchy.component.html',
  styleUrl: './scene-hierarchy.component.css',
})
export class SceneHierarchyComponent {
  private readonly sceneService = inject(SceneService);
  private readonly selection = inject(SelectionService);

  protected readonly scene = this.sceneService.currentScene;
  protected readonly selectedEntityId = this.selection.selectedEntityId;

  protected select(entityId: string): void {
    this.sceneService.selectEntity(entityId);
  }
}

