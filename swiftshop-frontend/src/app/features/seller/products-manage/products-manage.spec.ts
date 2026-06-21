import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductsManage } from './products-manage';

describe('ProductsManage', () => {
  let component: ProductsManage;
  let fixture: ComponentFixture<ProductsManage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductsManage],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductsManage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
