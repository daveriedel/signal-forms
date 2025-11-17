import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-powerpoint',
  imports: [],
  templateUrl: './powerpoint.html',
  styleUrl: './powerpoint.css',
})
export class Powerpoint {
  page = signal(0);
  router = inject(Router);
  onClicked = () => {
    this.page.update((p) => p + 1);
    if (this.page() === 2) {
      this.router.navigate(['/landingwithmusic']);
    }
  };
}
