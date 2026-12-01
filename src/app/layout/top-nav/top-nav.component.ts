import { Component, input, output, inject } from "@angular/core";
import { AuthService } from "../../features/auth/services/auth.service";
import { MatMenuModule } from "@angular/material/menu";
import { Router } from "@angular/router";
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  heroArrowRightStartOnRectangle,
  heroChevronDown,
  heroUserCircle,
} from '@ng-icons/heroicons/outline';


@Component({
  selector: 'app-topnav',
  imports: [
    MatMenuModule,
    NgIcon
  ],
  providers: [
    provideIcons({
      heroUserCircle,
      heroChevronDown,
      heroArrowRightStartOnRectangle,
    }),
  ],
  templateUrl: './top-nav.component.html'
})

export class TopNavComponent {
  readonly menuOpen = input(false);
  readonly menuToggle = output<void>();

  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  protected signOut(): void {
    this.auth.signOut();
    void this.router.navigateByUrl('/login', { replaceUrl: true });
  }
}
