import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './layout/footer/footer.component';
import { TopNavComponent } from './layout/top-nav/top-nav.component';
import { SidenavComponent } from './layout/side-nav/side-nav.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TopNavComponent, SidenavComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
}
