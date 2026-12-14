import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'casos/:id', loadComponent: () => import('./features/case-studies/case-study-detail.component').then(m => m.CaseStudyDetailComponent) },

  // Las páginas antiguas ahora son secciones del inicio; se redirigen para no romper enlaces compartidos.
  { path: 'case-studies/:id', redirectTo: 'casos/:id' },
  { path: '**', redirectTo: '' },
];
