import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SsoMicrosoftComponent } from './sso-microsoft.component';

describe('SsoMicrosoftComponent', () => {
  let component: SsoMicrosoftComponent;
  let fixture: ComponentFixture<SsoMicrosoftComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SsoMicrosoftComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SsoMicrosoftComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
