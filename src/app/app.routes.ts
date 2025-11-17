import { Routes } from '@angular/router';
import { SignalFormPage } from './pages/form/signal-form';
import { LandingPage } from './pages/landing/landing';
import { Naming } from './pages/naming/naming';
import { Test } from './pages/test/test';
import { Rendering } from './pages/rendering/rendering';
import { Powerpoint } from './powerpoint/powerpoint';
import { LandingWithMusic } from './pages/landingwithmusic/landingwithmusic';

export const routes: Routes = [
  {
    component: Powerpoint,
    path: '',
  },
  {
    component: LandingPage,
    path: 'landing',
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
  {
    component: LandingWithMusic,
    path: 'landingwithmusic',
  },
];
