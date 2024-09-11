import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TeamLengthExceededPopupComponent } from './team-length-exceeded-popup.component';

describe('TeamLengthExceededPopupComponent', () => {
  let component: TeamLengthExceededPopupComponent;
  let fixture: ComponentFixture<TeamLengthExceededPopupComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TeamLengthExceededPopupComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TeamLengthExceededPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
