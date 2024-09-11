import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SetUpSidebarComponent } from './set-up-sidebar.component';

describe('SetUpSidebarComponent', () => {
  let component: SetUpSidebarComponent;
  let fixture: ComponentFixture<SetUpSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SetUpSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SetUpSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
