import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SelectionService {
  readonly selectedEntityId = signal<string | null>(null);
  readonly selectedBehaviorId = signal<string | null>(null);

  selectEntity(entityId: string | null): void {
    this.selectedEntityId.set(entityId);
    this.selectedBehaviorId.set(null);
  }

  selectBehavior(behaviorId: string | null): void {
    this.selectedBehaviorId.set(behaviorId);
  }
}

