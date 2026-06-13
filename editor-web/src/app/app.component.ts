import { Component, computed, inject, OnInit } from '@angular/core';

import { AssetBrowserComponent } from './features/editor/asset-browser/asset-browser.component';
import { BehaviorPanelComponent } from './features/editor/behavior-panel/behavior-panel.component';
import { InspectorComponent } from './features/editor/inspector/inspector.component';
import { NodePanelComponent } from './features/editor/node-panel/node-panel.component';
import { SceneHierarchyComponent } from './features/editor/scene-hierarchy/scene-hierarchy.component';
import { ScenePreviewComponent } from './features/editor/scene-preview/scene-preview.component';
import { EngineBridgeService } from './core/engine-bridge/engine-bridge.service';
import { SceneService } from './core/services/scene.service';

@Component({
  selector: 'pymagi-root',
  imports: [
    AssetBrowserComponent,
    BehaviorPanelComponent,
    InspectorComponent,
    NodePanelComponent,
    SceneHierarchyComponent,
    ScenePreviewComponent,
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent implements OnInit {
  private readonly bridge = inject(EngineBridgeService);
  private readonly sceneService = inject(SceneService);

  protected readonly scene = this.sceneService.currentScene;
  protected readonly isPlaying = this.bridge.isPlaying;
  protected readonly title = computed(() => this.scene()?.name ?? 'PYMAGI Editor');

  async ngOnInit(): Promise<void> {
    await this.sceneService.loadDefaultScene();
  }

  protected play(): void {
    this.bridge.play();
  }

  protected pause(): void {
    this.bridge.pause();
  }

  protected stop(): void {
    this.bridge.stop();
  }

  protected async save(): Promise<void> {
    await this.sceneService.saveScene();
  }
}

