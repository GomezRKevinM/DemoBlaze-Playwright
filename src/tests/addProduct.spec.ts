import { test } from '@playwright/test';
import { AddProduct } from '../pages/AddProductPage';

test('usuario puede agregar un producto al carrito', async ({ page }) =>{
  const addProduct = new AddProduct(page);
  await addProduct.goto();
  await addProduct.addProduct('Phones', 'Nokia lumia 1520');
  await addProduct.assertProductAdded('Nokia lumia 1520');
});