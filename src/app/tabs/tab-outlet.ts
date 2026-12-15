import { Component, input } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Tabs } from './tabs';
import { TabPanel } from './tab-panel';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[appTabOutlet]',
  template: `
    @for (tab of tabs().tabs(); track tab) {
      @if (tab.presentInDom()) {
        <div [appTabPanel]="tab">
          <ng-container *ngTemplateOutlet="tab.contentTemplate()?.templateRef || null" />
        </div>
      }
    }
  `,
  imports: [TabPanel, NgTemplateOutlet]
})
export class TabOutlet {
  public readonly tabs = input.required<Tabs>({ alias: 'appTabOutlet' });
}
