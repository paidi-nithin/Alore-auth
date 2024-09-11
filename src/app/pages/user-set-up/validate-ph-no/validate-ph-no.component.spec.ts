import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ValidatePhNoComponent } from './validate-ph-no.component';

describe('ValidatePhNoComponent', () => {
  let component: ValidatePhNoComponent;
  let fixture: ComponentFixture<ValidatePhNoComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ValidatePhNoComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ValidatePhNoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
