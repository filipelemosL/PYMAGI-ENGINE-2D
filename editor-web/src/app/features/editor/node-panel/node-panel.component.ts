import { Component, computed, inject } from '@angular/core';

import { NodeGraphService } from '../../../core/services/node-graph.service';
import { SceneService } from '../../../core/services/scene.service';
import { SelectionService } from '../../../core/services/selection.service';

@Component({
  selector: 'pymagi-node-panel',
  templateUrl: './node-panel.component.html',
  styleUrl: './node-panel.component.css',
})
export class NodePanelComponent {
  private readonly sceneService = inject(SceneService);
  private readonly selection = inject(SelectionService);
  private readonly nodeGraph = inject(NodeGraphService);

  protected readonly graph = computed(() => {
    const entity = this.sceneService.selectedEntity();
    const behaviorId = this.selection.selectedBehaviorId();
    const behavior =
      entity?.behaviors.find((candidate) => candidate.id === behaviorId) ?? entity?.behaviors[0] ?? null;
    return this.nodeGraph.graphForBehavior(behavior);
  });
}

