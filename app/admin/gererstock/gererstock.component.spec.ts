import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GererStockComponent } from './gererstock.component';

describe('GererstockComponent', () => {
  let component:GererStockComponent;
  let fixture: ComponentFixture<GererStockComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GererStockComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GererStockComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
