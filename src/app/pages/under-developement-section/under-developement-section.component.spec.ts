import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnderDevelopementSectionComponent } from './under-developement-section.component';

describe('UnderDevelopementSectionComponent', () => {
  let component: UnderDevelopementSectionComponent;
  let fixture: ComponentFixture<UnderDevelopementSectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ UnderDevelopementSectionComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(UnderDevelopementSectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
