import { Component } from '@angular/core';

import { Tabs } from './tabs/tabs';
import { Tab } from './tabs/tab';
import { TabContent } from './tabs/tab-content';
import { TabTriggerBase, TabTriggerButton } from './tabs/tab-trigger';
import { TabOutlet } from './tabs/tab-outlet';

@Component({
  selector: 'app-root',
  template: `
    <div class="tabs container">
      <div appTabs #tabs="appTabs">
        <ng-container appTab>
          <button appTabTrigger>First</button>
          <ng-template appTabContent>
            <p>First panel</p>
          </ng-template>
        </ng-container>
        <ng-container appTab>
          <button appTabTrigger>Second</button>
          <ng-template appTabContent>
            <p>Second panel</p>
          </ng-template>
        </ng-container>
        <ng-container appTab>
          <button appTabTrigger>Third</button>
          <ng-template appTabContent>
            <p>Third panel</p>
          </ng-template>
        </ng-container>
      </div>
      <div [appTabOutlet]="tabs"></div>
    </div>
  `,
  styles: `
    :host {
      display: grid;
      place-items: center;
      height: 100%;
    }
  `,
  imports: [Tabs, Tab, TabContent, TabTriggerBase, TabTriggerButton, TabOutlet]
})
export class App {}
