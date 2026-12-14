import { computed, Directive, inject } from '@angular/core';

import { Tab } from './tab';
import { Tabs } from './tabs';

@Directive({
  selector: '[appTabTrigger]',
  host: {
    '[id]': 'tab.id',
    class: 'tabs-tab',
    '[class.active]': 'tab.active()',
    role: 'tab',
    '[attr.tabindex]': 'tabindex()',
    '[attr.aria-selected]': 'tab.active()',
    '[attr.aria-controls]': 'tab.panelId'
  }
})
export class TabTriggerBase {
  protected readonly tabs = inject(Tabs);
  protected readonly tab = inject(Tab);

  protected readonly tabindex = computed(() => (!this.tab.active() ? -1 : undefined));
}

@Directive({
  selector: 'button[appTabTrigger]',
  host: {
    type: 'button',
    '(click)': 'tabs.switch(tab)'
  }
})
export class TabTriggerButton extends TabTriggerBase {}

@Directive({
  selector: 'a[appTabTrigger]',
  host: {
    '(click)': 'tabs.switch(tab)'
  }
})
export class TabTriggerLink extends TabTriggerBase {}
