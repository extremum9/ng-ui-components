import { contentChildren, Directive, linkedSignal } from '@angular/core';

import { Tab } from './tab';

@Directive({
  selector: '[appTabs]',
  exportAs: 'appTabs',
  host: {
    class: 'tabs-header',
    role: 'tablist'
  }
})
export class Tabs {
  public readonly tabs = contentChildren(Tab);

  public readonly activeId = linkedSignal(() => this.tabs()[0].id);

  public switch(tab: Tab): void {
    this.activeId.set(tab.id);
  }
}
