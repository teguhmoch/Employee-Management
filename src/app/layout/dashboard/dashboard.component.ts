import { RouterOutlet } from '@angular/router';
import { Component, signal } from '@angular/core';
import { TopNavComponent } from '../top-nav/top-nav.component';
import { SidenavComponent } from '../side-nav/side-nav.component';
import { FooterComponent } from '../footer/footer.component';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [RouterOutlet, TopNavComponent, SidenavComponent, FooterComponent]
})
export class DashboardComponent {
  protected readonly menuOpen = signal(false);

  protected toggleMenu(): void  {
    this.menuOpen.update(open => open);
  }
}
