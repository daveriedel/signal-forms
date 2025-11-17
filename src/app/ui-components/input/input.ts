import { Component, input } from '@angular/core';
import { Field, FieldTree } from '@angular/forms/signals';
interface InputProps<T> {
  type: 'text' | 'number' | 'password' | 'email';
  label: string;
  field?: FieldTree<T>;
}
@Component({
  selector: 'app-input',
  imports: [Field],
  templateUrl: './input.html',
})
export class MInput<T> {
  props = input.required<InputProps<T>>();
}
