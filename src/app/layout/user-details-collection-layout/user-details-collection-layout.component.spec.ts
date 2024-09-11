import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDetailsCollectionLayoutComponent } from './user-details-collection-layout.component';

describe('UserDetailsCollectionLayoutComponent', () => {
  let component: UserDetailsCollectionLayoutComponent;
  let fixture: ComponentFixture<UserDetailsCollectionLayoutComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UserDetailsCollectionLayoutComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UserDetailsCollectionLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
