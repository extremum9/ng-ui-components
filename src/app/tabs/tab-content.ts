import { Directive, inject, TemplateRef } from '@angular/core';

@Directive({
  selector: 'ng-template[appTabContent]'
})
export class TabContent {
  public readonly templateRef = inject(TemplateRef);
}
