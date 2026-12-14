import { Component, effect, input, signal, untracked, viewChildren } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';

import { Tabs } from './tabs';
import { TabPanel } from './tab-panel';
import { Tab } from './tab';

@Component({
  // eslint-disable-next-line @angular-eslint/component-selector
  selector: '[appTabOutlet]',
  template: `
    @for (tab of tabs().tabs(); track tab) {
      @if (tab.active() || displayedPanel()?.tab() === tab) {
        <div appTabPanel [tab]="tab" (transitionend)="onTransitionEnd(tab, $event)">
          <ng-container *ngTemplateOutlet="tab.contentTemplate()?.templateRef || null" />
        </div>
      }
    }
  `,
  imports: [TabPanel, NgTemplateOutlet]
})
export class TabOutlet {
  protected readonly displayedPanel = signal<TabPanel | null>(null);

  public readonly tabs = input.required<Tabs>({ alias: 'appTabOutlet' });

  protected readonly panels = viewChildren(TabPanel);

  constructor() {
    effect(() => {
      const nextPanel = this.panels().find((panel) => panel.tab().active()) ?? null;
      if (!nextPanel) {
        return;
      }

      const currentPanel = untracked(this.displayedPanel);
      if (!currentPanel) {
        this.displayedPanel.set(nextPanel);
        nextPanel.element.classList.add('active', 'show');
        return;
      }

      if (currentPanel === nextPanel) {
        return;
      }

      currentPanel.element.classList.remove('show');
    });
  }

  protected onTransitionEnd(tab: Tab, event: TransitionEvent): void {
    const currentPanel = this.displayedPanel();
    if (
      event.target !== event.currentTarget ||
      event.propertyName !== 'opacity' ||
      !currentPanel ||
      tab !== currentPanel.tab() ||
      currentPanel.element.classList.contains('show')
    ) {
      return;
    }

    const nextPanel = this.panels().find((panel) => panel.tab().active()) ?? null;
    currentPanel.element.classList.remove('active', 'show');
    this.displayedPanel.set(nextPanel);

    if (!nextPanel) {
      return;
    }

    nextPanel.element.classList.add('active');
    void nextPanel.element.offsetHeight;
    nextPanel.element.classList.add('show');
  }
}
