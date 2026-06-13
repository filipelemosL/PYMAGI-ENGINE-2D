import { Injectable, signal } from '@angular/core';

import { EngineBridgeMessage } from './engine-bridge-message.model';
import { Scene } from '../models/scene.model';

@Injectable({ providedIn: 'root' })
export class EngineBridgeService {
  readonly isPlaying = signal(false);
  readonly lastMessage = signal<EngineBridgeMessage | null>(null);

  async loadScene(sceneId: string): Promise<void> {
    this.send({ type: 'load_scene', payload: { sceneId } });
  }

  async saveScene(scene: Scene): Promise<void> {
    this.send({ type: 'save_scene', payload: { scene } });
  }

  updateBehaviorParam(
    entityId: string,
    behaviorId: string,
    paramPath: string,
    value: unknown,
  ): void {
    this.send({
      type: 'update_behavior_param',
      payload: { entityId, behaviorId, paramPath, value },
    });
  }

  play(): void {
    this.isPlaying.set(true);
    this.send({ type: 'play' });
  }

  pause(): void {
    this.isPlaying.set(false);
    this.send({ type: 'pause' });
  }

  stop(): void {
    this.isPlaying.set(false);
    this.send({ type: 'stop' });
  }

  reload(): void {
    this.send({ type: 'reload_scene' });
  }

  private send(message: EngineBridgeMessage): void {
    this.lastMessage.set(message);
  }
}

