import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { UsersService } from '../users/users.service';
import { ThemeService, Theme } from '../theme.service';
import { Observable } from 'rxjs';
import { User } from '../users/users.model';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  loggedUser$:Observable<User>;
  theme$: Observable<Theme>;
  
  constructor(
    private userService: UsersService,
    private themeService: ThemeService
  ) {
    this.loggedUser$ = this.userService.getMyData();
    this.theme$ = this.themeService.theme$;
  }

  toggleTheme(): void {
    this.themeService.toggleTheme();
  }
}
