import { Routes } from '@angular/router';
import { SignalFormPage } from './pages/form/signal-form';
import { LandingPage } from './pages/landing/landing';
import { Naming } from './pages/naming/naming';
import { Test } from './pages/test/test';
import { Rendering } from './pages/rendering/rendering';

export const routes: Routes = [
  {
    component: LandingPage,
    path: '',
  },
  {
    component: SignalFormPage,
    path: 'signalform',
  },
  {
    component: Naming,
    path: 'naming',
  },
  {
    component: Test,
    path: 'test',
  },
  {
    component: Rendering,
    path: 'rendering',
  },
];
