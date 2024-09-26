import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserapprovalsdashboarddataComponent } from './userapprovalsdashboarddata.component';

describe('UserapprovalsdashboarddataComponent', () => {
  let component: UserapprovalsdashboarddataComponent;
  let fixture: ComponentFixture<UserapprovalsdashboarddataComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserapprovalsdashboarddataComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserapprovalsdashboarddataComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
