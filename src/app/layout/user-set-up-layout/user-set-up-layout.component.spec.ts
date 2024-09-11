import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserSetUpLayoutComponent } from './user-set-up-layout.component';

describe('UserSetUpLayoutComponent', () => {
  let component: UserSetUpLayoutComponent;
  let fixture: ComponentFixture<UserSetUpLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserSetUpLayoutComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserSetUpLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
