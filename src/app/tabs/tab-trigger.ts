import { computed, Directive, ElementRef, inject } from '@angular/core';

import { Tab } from './tab';
import { Tabs } from './tabs';

@Directive({
  selector: '[appTabTrigger]',
  host: {
    '[id]': 'tab.id',
    class: 'tabs-tab',
    '[class.active]': 'tab.active()',
    '[class.disabled]': 'tab.disabled()',
    role: 'tab',
    '[attr.tabindex]': 'tabindex()',
    '[attr.aria-selected]': 'tab.active()',
    '[attr.aria-disabled]': 'tab.disabled()',
    '[attr.aria-controls]': 'tab.panelId'
  }
})
export class TabTriggerBase {
  protected readonly tabs = inject(Tabs);
  public readonly tab = inject(Tab);
  public readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly tabindex = computed(() =>
    this.tab.disabled() || !this.tab.active() ? -1 : undefined
  );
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
