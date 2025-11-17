import { Component, inject } from '@angular/core';
import { Button } from '../../ui-components/button/button';
import { Router } from '@angular/router';
import { Navcard, NavcardItem } from '../../ui-components/navcard/navcard';

@Component({
  selector: 'app-landing-page-music',
  imports: [Button, Navcard],
  templateUrl: './landingwihtmusic.html',
})
export class LandingWithMusic {
  private router = inject(Router);

  onFormClicked() {
    this.router.navigate(['/signalform']);
  }

  pages: Array<NavcardItem> = [
    {
      path: 'signalform',
      imgSrc: 'signalform.png',
      label: 'Signal forms',
    },
    {
      path: 'naming',
      imgSrc: 'naming.png',
      label: 'Naming and conventions',
    },
    {
      path: 'rendering',
      imgSrc: 'rendering.png',
      label: 'Rendering',
    },
  ];
}
