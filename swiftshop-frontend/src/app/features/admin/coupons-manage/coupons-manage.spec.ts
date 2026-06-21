import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CouponsManage } from './coupons-manage';

describe('CouponsManage', () => {
  let component: CouponsManage;
  let fixture: ComponentFixture<CouponsManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CouponsManage],
    }).compileComponents();

    fixture = TestBed.createComponent(CouponsManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
