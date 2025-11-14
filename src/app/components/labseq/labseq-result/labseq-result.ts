import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-labseq-result',
  imports: [],
  templateUrl: './labseq-result.html',
  styleUrl: './labseq-result.scss',
})
export class LabseqResult {
  @Input() result?: number[];
  @Input() returnType?: string;

}
