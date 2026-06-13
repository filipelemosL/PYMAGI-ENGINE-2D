import { Injectable } from '@angular/core';

import { Behavior } from '../models/scene.model';

@Injectable({ providedIn: 'root' })
export class BehaviorService {
  displayName(behavior: Behavior): string {
    if (behavior.type === 'AutoMoveBehavior') {
      return 'Auto Move';
    }
    return behavior.type;
  }
}

