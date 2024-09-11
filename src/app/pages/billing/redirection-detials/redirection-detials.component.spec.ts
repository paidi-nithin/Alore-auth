import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RedirectionDetialsComponent } from './redirection-detials.component';

describe('RedirectionDetialsComponent', () => {
  let component: RedirectionDetialsComponent;
  let fixture: ComponentFixture<RedirectionDetialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ RedirectionDetialsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RedirectionDetialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
