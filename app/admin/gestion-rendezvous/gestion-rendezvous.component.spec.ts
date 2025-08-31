import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GererRendezvousComponent} from './gestion-rendezvous.component';

describe('GestionRendezvousComponent', () => {
  let component:GererRendezvousComponent;
  let fixture: ComponentFixture<GererRendezvousComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GererRendezvousComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GererRendezvousComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
