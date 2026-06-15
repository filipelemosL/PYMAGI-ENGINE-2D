import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class EditorInteractionService {
  readonly isDraggingSceneObject = signal(false);

  startSceneObjectDrag(): void {
    this.isDraggingSceneObject.set(true);
  }

  stopSceneObjectDrag(): void {
    this.isDraggingSceneObject.set(false);
  }
}

