import { Component } from '@angular/core';
import { LabseqForm } from "./labseq-form/labseq-form";
import { ILabseq } from '../../model/labseq';
import { LabseqService } from '../../services/labseq.service';
import { LabseqResult } from './labseq-result/labseq-result';

@Component({
  selector: 'app-labseq',
  imports: [LabseqForm, LabseqResult],
  templateUrl: './labseq.html',
  styleUrl: './labseq.scss',
})
export class Labseq {

  labseqSequence?: number[];
  returnType?: string;

  constructor(
    private service: LabseqService
  ) {}

  getLabseqResult(event: ILabseq): void {
    this.returnType = event.returnType;
    if (this.returnType === 'position') {
      const positionValue = this.service.calculateLabseqPosition(event.quantity - 1);
      this.labseqSequence = [positionValue];
      return;
    }
    this.labseqSequence = this.service.calculateLabseqList(event.quantity);
  }
}
