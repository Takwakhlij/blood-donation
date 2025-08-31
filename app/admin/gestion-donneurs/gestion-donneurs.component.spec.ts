import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionDonneursComponent } from './gestion-donneurs.component';

describe('GestionDonneursComponent', () => {
  let component: GestionDonneursComponent;
  let fixture: ComponentFixture<GestionDonneursComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionDonneursComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionDonneursComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
