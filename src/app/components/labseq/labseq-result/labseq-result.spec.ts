import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabseqResult } from './labseq-result';

describe('LabseqResult', () => {
  let component: LabseqResult;
  let fixture: ComponentFixture<LabseqResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabseqResult]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LabseqResult);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
