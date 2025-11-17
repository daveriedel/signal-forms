import { Component, computed, input, output } from '@angular/core';
import { Option, RadioOption } from '../radio/radio-option';
import { FieldTree } from '@angular/forms/signals';

export interface RadioGroupProps<T> {
  options: Array<Option<T>>;
  label: string;
  field: FieldTree<T>;
}

@Component({
  selector: 'app-radio-group',
  imports: [RadioOption],
  templateUrl: './radio-group.html',
})
export class RadioGroup<T> {
  props = input.required<RadioGroupProps<T>>();
  changed = output<void>();
  parsedOptions = computed<Array<Option<T>>>(() => {
    return this.props().options.map((option) => ({
      value: option.value,
      viewValue: option.viewValue,
      field: this.props().field,
    }));
  });
}
