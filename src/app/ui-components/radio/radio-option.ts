import { Component, input, output } from '@angular/core';
import { Field, FieldTree } from '@angular/forms/signals';

export interface Option<T> {
  viewValue: string;
  value: T;
  field?: FieldTree<T>;
}
@Component({
  selector: 'app-radio-option',
  imports: [Field],
  templateUrl: './radio-option.html',
})
export class RadioOption<T> {
  option = input.required<Option<T>>();
  changed = output<void>();
}
