import { computed, contentChild, Directive, inject, input } from '@angular/core';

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

  public readonly disabled = input(false);
  public readonly destroyOnHide = input<boolean>();

  public readonly contentTemplate = contentChild(TabContent);

  public readonly active = computed(() => this.tabs.activeId() === this.id);
  public readonly presentInDom = computed(
    () => !(this.destroyOnHide() ?? this.tabs.destroyOnHide()) || this.active()
  );
}
