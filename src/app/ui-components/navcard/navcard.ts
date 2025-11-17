import { Component, inject, input } from '@angular/core';
import { Router } from '@angular/router';

export interface NavcardItem {
  path: string;
  imgSrc: string;
  label: string;
}
@Component({
  selector: 'app-navcard',
  imports: [],
  templateUrl: './navcard.html',
  styleUrl: './navcard.css',
})
export class Navcard {
  private router = inject(Router);
  navProps = input.required<NavcardItem>();
  onClick = () => {
    this.router.navigate([this.navProps().path]);
  };
}
