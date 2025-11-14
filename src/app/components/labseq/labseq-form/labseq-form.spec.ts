import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LabseqForm } from './labseq-form';

describe('LabseqForm', () => {
  let component: LabseqForm;
  let fixture: ComponentFixture<LabseqForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LabseqForm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LabseqForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
