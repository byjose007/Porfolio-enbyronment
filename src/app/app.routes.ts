import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) },
  { path: 'servicios', loadComponent: () => import('./features/services/services.component').then(m => m.ServicesComponent) },
  { path: 'casos', loadComponent: () => import('./features/case-studies/cases.component').then(m => m.CasesComponent) },
  { path: 'casos/:id', loadComponent: () => import('./features/case-studies/case-study-detail.component').then(m => m.CaseStudyDetailComponent) },
  { path: 'perfil', loadComponent: () => import('./features/profile/profile.component').then(m => m.ProfileComponent) },
  { path: 'contacto', loadComponent: () => import('./features/contact/contact.component').then(m => m.ContactComponent) },
  { path: 'notas', loadComponent: () => import('./features/notes/notes.component').then(m => m.NotesComponent) },
  { path: 'notas/:slug', loadComponent: () => import('./features/notes/note-detail.component').then(m => m.NoteDetailComponent) },

  // URLs antiguas (v1) para no romper enlaces compartidos
  { path: 'notes/:slug', redirectTo: 'notas/:slug' },
  { path: 'case-studies/:id', redirectTo: 'casos/:id' },

  { path: '**', redirectTo: '' },
];
