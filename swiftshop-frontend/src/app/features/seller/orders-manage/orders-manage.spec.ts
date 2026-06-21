import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OrdersManage } from './orders-manage';

describe('OrdersManage', () => {
  let component: OrdersManage;
  let fixture: ComponentFixture<OrdersManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrdersManage],
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
