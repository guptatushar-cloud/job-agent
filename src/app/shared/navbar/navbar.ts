import { Component, Input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  @Input() isLoggedIn = true;
  menuOpen = false;
  toggleMenu() { this.menuOpen = !this.menuOpen; }
  logout() { this.menuOpen = false; }
}
