import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainsInUseComponent } from './domains-in-use.component';

describe('DomainsInUseComponent', () => {
  let component: DomainsInUseComponent;
  let fixture: ComponentFixture<DomainsInUseComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DomainsInUseComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DomainsInUseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
