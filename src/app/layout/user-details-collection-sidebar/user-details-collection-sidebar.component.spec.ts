import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailsCollectionSidebarComponent } from './user-details-collection-sidebar.component';

describe('UserDetailsCollectionSidebarComponent', () => {
  let component: UserDetailsCollectionSidebarComponent;
  let fixture: ComponentFixture<UserDetailsCollectionSidebarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDetailsCollectionSidebarComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDetailsCollectionSidebarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
