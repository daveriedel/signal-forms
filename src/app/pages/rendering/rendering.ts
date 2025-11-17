import { Component, signal } from '@angular/core';
import { Button } from '../../ui-components/button/button';
import { NgClass } from '@angular/common';
import { Card } from '../../ui-components/card/card';

@Component({
  selector: 'app-rendering',
  imports: [Button, NgClass, Card],
  templateUrl: './rendering.html',
  styleUrl: './rendering.css',
})
export class Rendering {
  activePage = signal<'csr' | 'ssr' | 'ssg' | ''>('');
  imageMaps: { [key: string]: string } = {
    ['csr']: 'rendering/csrendering.png',
    ['ssr']: 'rendering/ssrendering.png',
    ['ssg']: 'rendering/ssgrendering.png',
  };
  onCsClicked = () => {
    this.activePage.set('csr');
  };
  onSsClicked = () => {
    this.activePage.set('ssr');
  };
  onSsgClicked = () => {
    this.activePage.set('ssg');
  };

  get currentImage() {
    return this.imageMaps[this.activePage()];
  }
}
