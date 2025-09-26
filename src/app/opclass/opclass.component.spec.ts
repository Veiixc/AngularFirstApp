import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OpclassComponent } from './opclass.component';

describe('OpclassComponent', () => {
  let component: OpclassComponent;
  let fixture: ComponentFixture<OpclassComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OpclassComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(OpclassComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
