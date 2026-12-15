import { afterRenderEffect, Directive, ElementRef, inject, input, signal } from '@angular/core';

import { Tab } from './tab';

@Directive({
  selector: '[appTabPanel]',
  host: {
    '[id]': 'tab().panelId',
    class: 'tabs-panel',
    '[class.active]': 'tab().active()',
    '[class.show]': 'show()',
    role: 'tabpanel',
    '[attr.aria-labelledby]': 'tab().id'
  }
})
export class TabPanel {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  protected readonly show = signal(false);

  public readonly tab = input.required<Tab>({ alias: 'appTabPanel' });

  constructor() {
    afterRenderEffect(() => {
      if (!this.tab().active()) {
        this.show.set(false);
        return;
      }

      void this.element.offsetHeight;
      this.show.set(true);
    });
  }
}
