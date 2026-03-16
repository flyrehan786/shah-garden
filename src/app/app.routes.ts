import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./home/home.component').then(m => m.HomeComponent) },
    { path: 'catalog', loadComponent: () => import('./catalog/catalog.component').then(m => m.CatalogComponent) },
    { path: 'ai-garden', loadComponent: () => import('./ai-garden/ai-garden.component').then(m => m.AiGardenComponent) },
    { path: 'about', loadComponent: () => import('./about/about.component').then(m => m.AboutComponent) },
    { path: '**', redirectTo: '' }
];
