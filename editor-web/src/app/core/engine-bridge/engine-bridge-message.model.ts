import { Entity, Scene } from '../models/scene.model';

export type EngineBridgeMessage =
  | { type: 'load_scene'; payload: { sceneId: string } }
  | { type: 'save_scene'; payload: { scene: Scene } }
  | { type: 'update_entity'; payload: { entity: Entity } }
  | {
      type: 'update_component';
      payload: { entityId: string; componentName: string; componentData: unknown };
    }
  | {
      type: 'update_behavior_param';
      payload: { entityId: string; behaviorId: string; paramPath: string; value: unknown };
    }
  | { type: 'play' | 'pause' | 'stop' | 'reload_scene'; payload?: Record<string, never> }
  | { type: 'request_runtime_state'; payload?: Record<string, never> };

