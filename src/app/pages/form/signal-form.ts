import { Component, computed, effect, signal } from '@angular/core';
import {
  schema,
  applyWhenValue,
  required,
  form,
  applyEach,
  min,
  max,
  Field,
} from '@angular/forms/signals';
import { RadioGroup, RadioGroupProps } from '../../ui-components/radio-group/radio-group';
import { Button } from '../../ui-components/button/button';
import { Card } from '../../ui-components/card/card';
import { MInput } from '../../ui-components/input/input';
import { RadioOption } from '../../ui-components/radio/radio-option';

interface MeterRegistratie {
  meterAfgesloten: string;
  discipline: string;
  kloptHetMeternummer: string | null;
  aangetroffenMeternummer: string | null;
  telwerkAfleesbaar: string;
  telwerken: Telwerk[];
}

interface Telwerk {
  telwerkID: number;
  plausibeleOndergrens: number | null;
  plausibeleBovengrens: number | null;
  meterstand: number | null;
}

@Component({
  selector: 'app-signal-form-page',
  imports: [Field, RadioOption, Button, Card, MInput, RadioGroup],
  templateUrl: './signal-form.html',
})
export class SignalFormPage {
  protected readonly title = signal('signal-forms');

  valid = computed(() => this.meterRegistratieForm().valid);
  leesbaar = computed(() => {
    return this.meterRegistratieForm.telwerkAfleesbaar().value() as unknown as string;
  });

  meterRegistratieModel = signal<MeterRegistratie>({
    meterAfgesloten: 'false',
    discipline: 'G',
    kloptHetMeternummer: null,
    aangetroffenMeternummer: null,
    telwerkAfleesbaar: 'true',
    telwerken: [
      {
        telwerkID: 0,
        plausibeleOndergrens: 0,
        plausibeleBovengrens: 100,
        meterstand: null,
      },
      {
        telwerkID: 1,
        plausibeleOndergrens: 10,
        plausibeleBovengrens: 100,
        meterstand: null,
      },
    ],
  });

  telwerkenSchema = schema<Telwerk>((p) => {
    applyWhenValue(
      p.meterstand,
      (value): value is number => value !== null,
      (q) => {
        min(q, 0, { message: 'De meterstand is te laag' });
        max(q, 1000, { message: 'De meterstand is te hoog' });
      },
    );

    required(p.meterstand, { message: 'Dit veld is verplicht' });
  });

  meterRegistratieForm = form(this.meterRegistratieModel, (p) => {
    required(p.meterAfgesloten, { message: 'Dit veld is verplicht' });
    required(p.telwerkAfleesbaar, { message: 'Dit veld is verplicht' });
    applyEach(p.telwerken, this.telwerkenSchema);
  });

  sortTelwerkenByMeterstand = () => {
    this.meterRegistratieModel.update((current) => ({
      ...current,
      telwerken: [...current.telwerken].sort((a, b) => {
        return a.meterstand! - b.meterstand!;
      }),
    }));
  };

  onAddTelwerk() {
    const telwerken = [
      ...this.meterRegistratieModel().telwerken,
      {
        telwerkID: this.meterRegistratieModel().telwerken.length,
        plausibeleOndergrens: 0,
        plausibeleBovengrens: 100,
        meterstand: null,
      },
    ];

    this.meterRegistratieModel.update((current) => ({
      ...current,
      telwerken: telwerken,
    }));
  }

  onRemoveTelwerk() {
    const telwerken = [...this.meterRegistratieModel().telwerken];
    telwerken.pop();

    this.meterRegistratieModel.update((current) => ({
      ...current,
      telwerken: telwerken,
    }));
  }

  getFormErrors() {
    return this.meterRegistratieForm()
      .errors()
      .map((e) => e.message)
      .join(', ');
  }

  onAfleesbaarChanged() {
    //effect is not the correct way to handle state changes based on other state changes
    //explicitly handle the change in the event handler

    // METHOD 1: update the model directly
    // this.meterRegistratieModel.update((current) => ({
    //   ...current,
    //   telwerken: [....]
    // });
    //
    // METHOD 2: update the form value directly
    this.meterRegistratieForm.telwerken().value.set(
      this.meterRegistratieForm.telwerkAfleesbaar().value() === 'true'
        ? [
            {
              telwerkID: 0,
              plausibeleOndergrens: null,
              plausibeleBovengrens: null,
              meterstand: null,
            },
          ]
        : [],
    );
  }

  get meterAfgeslotenRadiooptions(): RadioGroupProps<string> {
    return {
      options: [
        {
          viewValue: 'Ja',
          value: 'true',
        },
        {
          viewValue: 'nee',
          value: 'false',
        },
      ],
      label: 'Is de meter afgesloten?',
      field: this.meterRegistratieForm.meterAfgesloten,
    };
  }

  get telwerkAfleesbaarRadiooptions(): RadioGroupProps<string> {
    return {
      options: [
        {
          viewValue: 'Ja',
          value: 'true',
        },
        {
          viewValue: 'nee',
          value: 'false',
        },
      ],
      label: 'Is het telwerk afleesbaar?',
      field: this.meterRegistratieForm.telwerkAfleesbaar,
    };
  }
}
