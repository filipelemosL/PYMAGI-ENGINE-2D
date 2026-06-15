import { Component, ElementRef, ViewChild, inject } from '@angular/core';

import { Entity } from '../../../core/models/scene.model';
import { EditorInteractionService } from '../../../core/services/editor-interaction.service';
import { SceneService } from '../../../core/services/scene.service';
import { SelectionService } from '../../../core/services/selection.service';

@Component({
  selector: 'pymagi-scene-preview',
  templateUrl: './scene-preview.component.html',
  styleUrl: './scene-preview.component.css',
})
export class ScenePreviewComponent {
  @ViewChild('stage', { static: true })
  private readonly stage?: ElementRef<SVGSVGElement>;

  private readonly sceneService = inject(SceneService);
  private readonly selection = inject(SelectionService);
  private readonly interaction = inject(EditorInteractionService);

  protected readonly scene = this.sceneService.currentScene;
  protected readonly selectedEntityId = this.selection.selectedEntityId;
  private draggingEntityId: string | null = null;
  private hasDragged = false;
  private suppressNextBackgroundClick = false;

  protected select(entity: Entity, event: PointerEvent): void {
    event.stopPropagation();
    this.draggingEntityId = entity.id;
    this.hasDragged = false;
    this.interaction.startSceneObjectDrag();
    this.sceneService.selectEntity(entity.id);
  }

  protected keepSelected(event: MouseEvent): void {
    event.stopPropagation();
  }

  protected clearSelection(event: MouseEvent): void {
    event.stopPropagation();
    if (this.suppressNextBackgroundClick) {
      this.suppressNextBackgroundClick = false;
      return;
    }
    this.selection.selectEntity(null);
  }

  protected moveSelected(event: PointerEvent): void {
    if (!this.draggingEntityId || !this.stage) {
      return;
    }
    this.hasDragged = true;
    const point = this.toScenePoint(event);
    this.sceneService.moveEntity(this.draggingEntityId, point.x, point.y);
  }

  protected stopDrag(): void {
    if (this.draggingEntityId && this.hasDragged) {
      this.suppressNextBackgroundClick = true;
    }
    this.draggingEntityId = null;
    this.hasDragged = false;
    this.interaction.stopSceneObjectDrag();
  }

  protected rotationTransform(entity: Entity): string {
    const sprite = entity.components.sprite;
    if (!sprite || entity.components.transform.rotation === 0) {
      return '';
    }
    const centerX = entity.components.transform.x + sprite.width / 2;
    const centerY = entity.components.transform.y + sprite.height / 2;
    return `rotate(${entity.components.transform.rotation} ${centerX} ${centerY})`;
  }

  protected trianglePoints(entity: Entity): string {
    const sprite = entity.components.sprite;
    if (!sprite) {
      return '';
    }
    const x = entity.components.transform.x;
    const y = entity.components.transform.y;
    const width = sprite.width;
    const height = sprite.height;
    return `${x + width / 2},${y} ${x + width},${y + height} ${x},${y + height}`;
  }

  private toScenePoint(event: PointerEvent): { x: number; y: number } {
    const svg = this.stage?.nativeElement;
    if (!svg) {
      return { x: 0, y: 0 };
    }
    const rect = svg.getBoundingClientRect();
    const viewWidth = 640;
    const viewHeight = 360;
    const scale = Math.max(rect.width / viewWidth, rect.height / viewHeight);
    const renderedWidth = viewWidth * scale;
    const renderedHeight = viewHeight * scale;
    const offsetX = (rect.width - renderedWidth) / 2;
    const offsetY = (rect.height - renderedHeight) / 2;
    const x = (event.clientX - rect.left - offsetX) / scale;
    const y = (event.clientY - rect.top - offsetY) / scale;
    return { x: Math.round(x), y: Math.round(y) };
  }
}
