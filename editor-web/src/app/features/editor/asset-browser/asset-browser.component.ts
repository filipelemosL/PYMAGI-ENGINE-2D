import { Component, inject } from '@angular/core';

import { AssetService } from '../../../core/services/asset.service';

@Component({
  selector: 'pymagi-asset-browser',
  templateUrl: './asset-browser.component.html',
  styleUrl: './asset-browser.component.css',
})
export class AssetBrowserComponent {
  protected readonly assets = inject(AssetService).assets;
}

