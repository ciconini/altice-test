import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class LabseqService {

  sequenceMemo: { [key: number]: number } = {0: 0, 1: 1, 2: 0, 3: 1}; //set base cases

  public calculateLabseqList(quantity: number): number[] {
    let calculatedSeq = [];
    for (let i = 0; i < quantity; i++) {
      calculatedSeq.push(this.labseq(i));
    }
    return calculatedSeq;
  }

  public calculateLabseqPosition(position: number): number {
    for (let i = 0; i <= position; i++) {
      this.labseq(i);
    }
    return this.sequenceMemo[position];
  }

  private labseq(n: number): number {
    if (n in this.sequenceMemo) return this.sequenceMemo[n]; //if already calculated, return from memo

    this.sequenceMemo[n] = this.labseq(n - 4) + this.labseq(n - 3);
    return this.sequenceMemo[n];
  }
}
