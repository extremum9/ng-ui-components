import { contentChildren, Directive, DOCUMENT, inject, input, linkedSignal } from '@angular/core';

import { Tab } from './tab';
import { TabTriggerBase } from './tab-trigger';

@Directive({
  selector: '[appTabs]',
  exportAs: 'appTabs',
  host: {
    class: 'tabs-header',
    role: 'tablist',
    '(keydown.arrowLeft)': 'onKeyDown($any($event))',
    '(keydown.arrowRight)': 'onKeyDown($any($event))',
    '(keydown.home)': 'onKeyDown($any($event))',
    '(keydown.end)': 'onKeyDown($any($event))'
  }
})
export class Tabs {
  private readonly document = inject(DOCUMENT);

  public readonly destroyOnHide = input(true);

  public readonly tabs = contentChildren(Tab);
  public readonly triggers = contentChildren(TabTriggerBase);

  public readonly activeId = linkedSignal(() => this.tabs()[0].id);

  public switch(tab: Tab): void {
    if (!tab.disabled()) {
      this.activeId.set(tab.id);
    }
  }

  public onKeyDown(event: KeyboardEvent): void {
    const enabledTriggers = this.triggers().filter((trigger) => !trigger.tab.disabled());
    const maxIndex = enabledTriggers.length - 1;

    let currentIndex = -1;
    enabledTriggers.forEach((trigger, index) => {
      if (trigger.element === this.document.activeElement) {
        currentIndex = index;
      }
    });

    if (enabledTriggers.length) {
      switch (event.key) {
        case 'ArrowLeft':
          currentIndex = currentIndex === 0 ? maxIndex : currentIndex - 1;
          break;
        case 'ArrowRight':
          currentIndex = currentIndex === maxIndex ? 0 : currentIndex + 1;
          break;
        case 'Home':
          currentIndex = 0;
          break;
        case 'End':
          currentIndex = maxIndex;
          break;
      }

      enabledTriggers[currentIndex].element.focus();
      event.preventDefault();
    }
  }
}
