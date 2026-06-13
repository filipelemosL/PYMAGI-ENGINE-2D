import { Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { AutoMoveParams, Behavior } from '../../../core/models/scene.model';
import { BehaviorService } from '../../../core/services/behavior.service';
import { SceneService } from '../../../core/services/scene.service';
import { SelectionService } from '../../../core/services/selection.service';

@Component({
  selector: 'pymagi-behavior-panel',
  imports: [FormsModule],
  templateUrl: './behavior-panel.component.html',
  styleUrl: './behavior-panel.component.css',
})
export class BehaviorPanelComponent {
  private readonly sceneService = inject(SceneService);
  private readonly selection = inject(SelectionService);
  protected readonly behaviorService = inject(BehaviorService);

  protected readonly entity = this.sceneService.selectedEntity;
  protected readonly selectedBehaviorId = this.selection.selectedBehaviorId;
  protected readonly selectedBehavior = computed(() => {
    const entity = this.entity();
    const selectedId = this.selectedBehaviorId();
    return entity?.behaviors.find((behavior) => behavior.id === selectedId) ?? entity?.behaviors[0] ?? null;
  });

  protected selectBehavior(behaviorId: string): void {
    this.selection.selectBehavior(behaviorId);
  }

  protected isAutoMove(behavior: Behavior): boolean {
    return behavior.type === 'AutoMoveBehavior';
  }

  protected autoMoveParams(behavior: Behavior): AutoMoveParams {
    return behavior.params as AutoMoveParams;
  }

  protected updateEnabled(entityId: string, behaviorId: string, checked: boolean): void {
    this.sceneService.updateBehaviorEnabled(entityId, behaviorId, checked);
  }

  protected updateParam(
    entityId: string,
    behaviorId: string,
    paramPath: string,
    value: string,
  ): void {
    this.sceneService.updateBehaviorParam(entityId, behaviorId, paramPath, Number(value));
  }
}
