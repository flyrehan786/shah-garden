import { Component, OnInit, ViewEncapsulation } from '@angular/core';
import { RouterOutlet, RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { SidebarModule } from 'primeng/sidebar';
import { ButtonModule } from 'primeng/button';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { CheckboxModule } from 'primeng/checkbox';
import { DropdownModule } from 'primeng/dropdown';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule, SidebarModule, ButtonModule, SelectButtonModule, FormsModule, CheckboxModule, DropdownModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class AppComponent implements OnInit {
  sidebarActive = false;
  profileSidebarVisible = false;
  isDark = true;
  themeOptions = [{label: 'DARK', value: 'dark'}, {label: 'LIGHT', value: 'light'}];
  selectedTheme = 'dark';
  reverseMouse = true;
  tenants = [{label: 'Select Tenant', value: null}];
  selectedTenant = null;

  constructor(private router: Router) {}

  ngOnInit() {
    this.applyTheme(this.selectedTheme);

    // Scroll to top on every navigation
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      window.scrollTo(0, 0);
      const mainContainer = document.querySelector('.layout-main-container');
      if (mainContainer) {
        mainContainer.scrollTop = 0;
      }
    });
  }

  onThemeChange(event: any) {
    this.applyTheme(event.value);
  }

  toggleTheme() {
    this.selectedTheme = this.isDark ? 'light' : 'dark';
    this.applyTheme(this.selectedTheme);
  }

  applyTheme(theme: string) {
    this.isDark = theme === 'dark';
    const themeLink = document.getElementById('app-theme') as HTMLLinkElement;
    if (themeLink) {
        themeLink.href = this.isDark ? 'assets/themes/lara-dark-green/theme.css' : 'assets/themes/lara-light-green/theme.css';
    }
    if(this.isDark) {
      document.body.classList.add('dark-mode');
      document.body.classList.remove('light-mode');
    } else {
      document.body.classList.add('light-mode');
      document.body.classList.remove('dark-mode');
    }
  }

  closeSidebar() {
    this.sidebarActive = false;
  }
}
