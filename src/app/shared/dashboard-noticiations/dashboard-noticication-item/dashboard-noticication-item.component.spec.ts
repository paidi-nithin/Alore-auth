import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DashboardNoticicationItemComponent } from './dashboard-noticication-item.component';

describe('DashboardNoticicationItemComponent', () => {
  let component: DashboardNoticicationItemComponent;
  let fixture: ComponentFixture<DashboardNoticicationItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DashboardNoticicationItemComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DashboardNoticicationItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
