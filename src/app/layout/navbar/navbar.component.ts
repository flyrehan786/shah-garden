import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';
import { SharedModule } from 'primeng/api';
import { NgClass, NgIf } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [MenubarModule, NgClass, NgIf, ButtonModule, SharedModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  items: MenuItem[] | undefined;
  isDark = false;

  ngOnInit() {
    this.items = [
      {
        label: 'Home',
        icon: 'pi pi-fw pi-home',
        routerLink: '/'
      },
      {
        label: 'Catalog',
        icon: 'pi pi-fw pi-shopping-bag',
        routerLink: '/catalog'
      },
      {
        label: 'AI Garden',
        icon: 'pi pi-fw pi-bolt',
        routerLink: '/ai-garden'
      },
      {
        label: 'About Us',
        icon: 'pi pi-fw pi-info-circle',
        routerLink: '/about'
      }
    ];
  }

  toggleTheme() {
    this.isDark = !this.isDark;
    const themeLink = document.getElementById('app-theme') as HTMLLinkElement;
    if (themeLink) {
        themeLink.href = this.isDark ? 'assets/themes/lara-dark-green/theme.css' : 'assets/themes/lara-light-green/theme.css';
    }
  }
}
