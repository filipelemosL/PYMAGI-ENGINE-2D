import { Injectable } from '@angular/core';

import { NodeGraph } from '../models/node-graph.model';
import { Behavior } from '../models/scene.model';

@Injectable({ providedIn: 'root' })
export class NodeGraphService {
  graphForBehavior(behavior: Behavior | null): NodeGraph | null {
    if (!behavior || behavior.type !== 'AutoMoveBehavior') {
      return null;
    }

    return {
      nodes: [
        { id: 'node_01', type: 'OnUpdate', category: 'Events' },
        { id: 'node_02', type: 'GetDeltaTime', category: 'Values' },
        {
          id: 'node_03',
          type: 'MoveEntity',
          category: 'Movement',
          params: behavior.params as Record<string, unknown>,
        },
      ],
      connections: [
        { from: 'node_01', to: 'node_03' },
        { from: 'node_02', to: 'node_03' },
      ],
    };
  }
}

