import { Vector2 } from './vector2.model';

export interface Scene {
  id: string;
  name: string;
  entities: Entity[];
}

export interface Entity {
  id: string;
  name: string;
  components: {
    transform: TransformComponent;
    sprite?: SpriteComponent;
  };
  behaviors: Behavior[];
}

export interface TransformComponent {
  x: number;
  y: number;
  scaleX: number;
  scaleY: number;
  rotation: number;
}

export interface SpriteComponent {
  type: 'rect' | 'circle' | 'triangle' | 'sprite';
  color: string;
  width: number;
  height: number;
  visible: boolean;
  asset: string | null;
}

export interface Behavior {
  id: string;
  type: string;
  enabled: boolean;
  params: AutoMoveParams | Record<string, unknown>;
}

export interface AutoMoveParams {
  speed: number;
  direction: Vector2;
}
