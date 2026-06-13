import { Injectable, signal } from '@angular/core';

import { ProjectAsset } from '../models/asset.model';

@Injectable({ providedIn: 'root' })
export class AssetService {
  readonly assets = signal<ProjectAsset[]>([
    {
      id: 'manual_square_texture',
      name: 'Manual Square Texture',
      path: 'assets/textures/square.png',
      type: 'image',
    },
  ]);
}

