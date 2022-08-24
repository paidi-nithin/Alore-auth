import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SideTreeStructureComponent } from './side-tree-structure.component';

describe('SideTreeStructureComponent', () => {
  let component: SideTreeStructureComponent;
  let fixture: ComponentFixture<SideTreeStructureComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ SideTreeStructureComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SideTreeStructureComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
