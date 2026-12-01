import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidenav',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './side-nav.component.html',
})
export class SidenavComponent {
  readonly linkSelected = output<void>();
}
