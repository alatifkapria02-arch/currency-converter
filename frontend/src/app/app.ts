import { Component, signal } from '@angular/core';
import { ConverterComponent } from './features/converter/converter';
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ConverterComponent],
  templateUrl: './app.html',
})
export class AppComponent {}
