import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvitesDashboardDataComponent } from './invites-dashboard-data.component';

describe('InvitesDashboardDataComponent', () => {
  let component: InvitesDashboardDataComponent;
  let fixture: ComponentFixture<InvitesDashboardDataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ InvitesDashboardDataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InvitesDashboardDataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
