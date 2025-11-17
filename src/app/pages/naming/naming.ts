import { Component, inject, signal } from '@angular/core';
import { Button } from '../../ui-components/button/button';
import { form, required } from '@angular/forms/signals';
import { RadioGroup, RadioGroupProps } from '../../ui-components/radio-group/radio-group';
import { Card } from '../../ui-components/card/card';
import { NgStyle } from '@angular/common';
import { Router } from '@angular/router';

enum NamingPages {
  POSTFIX,
  NEWMETHOD,
  PRIVATE,
  OUTPUT,
  INJECTOLD,
  INJECTNEW,
}

interface QuestionModel {
  questionText: string;
  givenAnswer: string;
  correctAnswer: string;
  answers: string[];
}
@Component({
  selector: 'app-naming',
  imports: [Button, RadioGroup, Card, NgStyle],
  templateUrl: './naming.html',
  styleUrl: './naming.css',
})
export class Naming {
  router = inject(Router);
  activePage = signal(NamingPages.POSTFIX);
  questionNamingModel = signal<QuestionModel>({
    questionText: 'Wat doet afhandeltaak-meterwissel.service.ts?',
    givenAnswer: '',
    correctAnswer: 'Weet ik veel?',
    answers: [
      'De afhandeltaak genaamd meterwissel servicen',
      'We hebben helemaal geen afhandeltaak-meterwissel.service.ts in onze app',
      'Weet ik veel?',
    ],
  });

  templateVarModel = signal<QuestionModel>({
    questionText:
      'Hoe wil Angular dat je de variabele in je component noemt als hij alleen in zijn template gebruikt wordt?',
    givenAnswer: '',
    correctAnswer: 'protected displayLabel',
    answers: ['displayLabel', 'protected displayLabel', 'private displayLabel'],
  });

  inputOutputNamingModel = signal<QuestionModel>({
    questionText: 'Hoe mag een output niet heten volgens de grote bazen van Angular?',
    givenAnswer: '',
    correctAnswer: 'onClicked',
    answers: ['clicked', 'onClicked', 'clickedieclack'],
  });

  countdown = signal<number | null>(null);

  answerCorrect = signal<boolean | null>(null);
  answerSubmitted = signal(false);

  questionNamingModelForm = form(this.questionNamingModel, (p) => {
    required(p.givenAnswer, { message: 'Antwoord is verplicht' });
  });

  questionTemplateVarModelForm = form(this.templateVarModel, (p) => {
    required(p.givenAnswer, { message: 'Antwoord is verplicht' });
  });

  questionInputOutputNamingModelForm = form(this.inputOutputNamingModel, (p) => {
    required(p.givenAnswer, { message: 'Antwoord is verplicht' });
  });

  namingOptions: RadioGroupProps<string> = {
    options: [
      ...this.questionNamingModel().answers.map((q) => ({
        value: q,
        viewValue: q,
      })),
    ],
    label: this.questionNamingModel().questionText,
    field: this.questionNamingModelForm.givenAnswer,
  };

  templateVarOptions: RadioGroupProps<string> = {
    options: [
      ...this.templateVarModel().answers.map((q) => ({
        value: q,
        viewValue: q,
      })),
    ],
    label: this.templateVarModel().questionText,
    field: this.questionTemplateVarModelForm.givenAnswer,
  };

  outputNamingOptions: RadioGroupProps<string> = {
    options: [
      ...this.inputOutputNamingModel().answers.map((q) => ({
        value: q,
        viewValue: q,
      })),
    ],
    label: this.inputOutputNamingModel().questionText,
    field: this.questionInputOutputNamingModelForm.givenAnswer,
  };

  onYeetClicked() {
    this.answerCorrect.set(this.isAnswerCorrect());
    this.answerSubmitted.set(true);
    if (this.answerCorrect()) {
      this.startCountdown(5); // 5 seconds countdown
    }
  }

  resetState = () => {
    this.answerSubmitted.set(false);
    this.answerCorrect.set(null);
  };

  isAnswerCorrect() {
    switch (this.activePage()) {
      case NamingPages.POSTFIX:
        return this.questionNamingModel().givenAnswer === this.questionNamingModel().correctAnswer;
      case NamingPages.PRIVATE:
        return this.templateVarModel().givenAnswer === this.templateVarModel().correctAnswer;
      case NamingPages.OUTPUT:
        return (
          this.inputOutputNamingModel().givenAnswer === this.inputOutputNamingModel().correctAnswer
        );
      default:
        return true;
    }
  }

  confettiArray = Array.from({ length: 24 }).map((_, i) => ({
    left: Math.random() * 100,
    top: Math.random() * 20,
    color: ['#f87171', '#fbbf24', '#34d399', '#60a5fa', '#a78bfa', '#f472b6'][i % 6],
    delay: Math.random() * 400,
  }));

  startCountdown(seconds: number) {
    this.countdown.set(seconds);
    const interval = setInterval(() => {
      const current = this.countdown();
      if (current && current > 1) {
        this.countdown.set(current - 1);
      } else {
        clearInterval(interval);
        this.countdown.set(null);
        this.resetState();
        const page = Number(this.activePage());
        this.activePage.set(page + 1);
        if (this.activePage() > NamingPages.INJECTNEW) {
          this.router.navigate(['/landing']);
        }
      }
    }, 1000);
  }

  exampleCode = `
displayLabel = computed(() =>
  this.inputProps().label ?? 'Default Label';
);

\`<div>{{displayLabel()}}</div>\`
`;
}
