import { Component, signal } from '@angular/core';
import { Labseq } from "./components/labseq/labseq";

@Component({
  selector: 'app-root',
  imports: [Labseq],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('Labseq Calculator');
}
