import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvestDashboard } from './invest-dashboard';

describe('InvestDashboard', () => {
  let component: InvestDashboard;
  let fixture: ComponentFixture<InvestDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvestDashboard]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvestDashboard);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
