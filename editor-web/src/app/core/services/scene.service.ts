import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { EngineBridgeService } from '../engine-bridge/engine-bridge.service';
import { Behavior, Entity, Scene } from '../models/scene.model';
import { SelectionService } from './selection.service';

const DEFAULT_SCENE_URL = '/assets/project/scenes/main_scene.json';
export type SceneObjectKind = 'rect' | 'circle' | 'triangle';

@Injectable({ providedIn: 'root' })
export class SceneService {
  private readonly http = inject(HttpClient);
  private readonly bridge = inject(EngineBridgeService);
  private readonly selection = inject(SelectionService);

  readonly currentScene = signal<Scene | null>(null);
  readonly selectedEntity = computed(() => {
    const scene = this.currentScene();
    const selectedId = this.selection.selectedEntityId();
    return scene?.entities.find((entity) => entity.id === selectedId) ?? null;
  });

  async loadDefaultScene(): Promise<void> {
    const scene = await firstValueFrom(this.http.get<Scene>(DEFAULT_SCENE_URL));
    this.currentScene.set(scene);
    this.selection.selectEntity(scene.entities[0]?.id ?? null);
    await this.bridge.loadScene(scene.id);
  }

  async saveScene(): Promise<void> {
    const scene = this.currentScene();
    if (scene) {
      await this.bridge.saveScene(scene);
    }
  }

  selectEntity(entityId: string): void {
    this.selection.selectEntity(entityId);
  }

  addEntity(kind: SceneObjectKind): void {
    const scene = this.currentScene();
    if (!scene) {
      return;
    }

    const entity = createSceneEntity(kind, scene.entities.length + 1);
    this.currentScene.set({
      ...scene,
      entities: [...scene.entities, entity],
    });
    this.selection.selectEntity(entity.id);
  }

  updateEntityName(entityId: string, name: string): void {
    this.updateEntity(entityId, (entity) => ({ ...entity, name }));
  }

  updateTransform(entityId: string, key: keyof Entity['components']['transform'], value: number): void {
    this.updateEntity(entityId, (entity) => ({
      ...entity,
      components: {
        ...entity.components,
        transform: {
          ...entity.components.transform,
          [key]: value,
        },
      },
    }));
  }

  updateSprite(entityId: string, key: string, value: string | number | boolean | null): void {
    this.updateEntity(entityId, (entity) => {
      const sprite = entity.components.sprite;
      if (!sprite) {
        return entity;
      }
      return {
        ...entity,
        components: {
          ...entity.components,
          sprite: {
            ...sprite,
            [key]: value,
          },
        },
      };
    });
  }

  updateBehaviorParam(
    entityId: string,
    behaviorId: string,
    paramPath: string,
    value: string | number | boolean,
  ): void {
    this.updateEntity(entityId, (entity) => ({
      ...entity,
      behaviors: entity.behaviors.map((behavior) =>
        behavior.id === behaviorId ? updateBehaviorParam(behavior, paramPath, value) : behavior,
      ),
    }));
    this.bridge.updateBehaviorParam(entityId, behaviorId, paramPath, value);
  }

  updateBehaviorEnabled(entityId: string, behaviorId: string, enabled: boolean): void {
    this.updateEntity(entityId, (entity) => ({
      ...entity,
      behaviors: entity.behaviors.map((behavior) =>
        behavior.id === behaviorId ? { ...behavior, enabled } : behavior,
      ),
    }));
    this.bridge.updateBehaviorParam(entityId, behaviorId, 'enabled', enabled);
  }

  moveEntity(entityId: string, x: number, y: number): void {
    this.updateEntity(entityId, (entity) => ({
      ...entity,
      components: {
        ...entity.components,
        transform: {
          ...entity.components.transform,
          x,
          y,
        },
      },
    }));
  }

  private updateEntity(entityId: string, updater: (entity: Entity) => Entity): void {
    const scene = this.currentScene();
    if (!scene) {
      return;
    }
    this.currentScene.set({
      ...scene,
      entities: scene.entities.map((entity) => (entity.id === entityId ? updater(entity) : entity)),
    });
  }
}

function createSceneEntity(kind: SceneObjectKind, index: number): Entity {
  const names: Record<SceneObjectKind, string> = {
    rect: 'Quadrado',
    circle: 'Circulo',
    triangle: 'Triangulo',
  };

  return {
    id: `${kind}_${Date.now()}_${index}`,
    name: `${names[kind]} ${index}`,
    components: {
      transform: {
        x: 288,
        y: 164,
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
      },
      sprite: {
        type: kind,
        color: '#ff4757',
        width: 32,
        height: 32,
        visible: true,
        asset: null,
      },
    },
    behaviors: [],
  };
}

function updateBehaviorParam(
  behavior: Behavior,
  paramPath: string,
  value: string | number | boolean,
): Behavior {
  const params = structuredClone(behavior.params) as Record<string, unknown>;
  const path = paramPath.split('.');
  let cursor = params;
  for (const part of path.slice(0, -1)) {
    cursor[part] = { ...(cursor[part] as Record<string, unknown>) };
    cursor = cursor[part] as Record<string, unknown>;
  }
  cursor[path[path.length - 1]] = value;
  return { ...behavior, params };
}
