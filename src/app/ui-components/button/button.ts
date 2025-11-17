import { Component, input, output } from '@angular/core';

interface ButtonProps {
  text: string;
  type?: 'primary' | 'secondary' | 'tertiary';
  disabled?: boolean;
}

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
})
export class Button {
  props = input.required<ButtonProps>();
  clicked = output<void>();
}
