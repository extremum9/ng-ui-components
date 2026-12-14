import { Directive, ElementRef, inject, input } from '@angular/core';

import { Tab } from './tab';

@Directive({
  selector: '[appTabPanel]',
  host: {
    '[id]': 'tab().panelId',
    class: 'tabs-panel',
    role: 'tabpanel',
    '[attr.aria-labelledby]': 'tab().id'
  }
})
export class TabPanel {
  public readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;

  public readonly tab = input.required<Tab>();
}
