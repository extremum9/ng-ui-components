import { computed, contentChild, Directive, inject } from '@angular/core';

import { TabContent } from './tab-content';
import { Tabs } from './tabs';

let counter = 0;

@Directive({
  selector: '[appTab]'
})
export class Tab {
  private readonly tabs = inject(Tabs);

  public readonly id = `tab-${counter++}`;
  public readonly panelId = `${this.id}-panel`;

  public readonly contentTemplate = contentChild(TabContent);

  public readonly active = computed(() => this.tabs.activeId() === this.id);
}
