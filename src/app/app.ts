import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SignalFormPage } from './pages/form/signal-form';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, SignalFormPage, RouterLink],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('signal-forms');
}
