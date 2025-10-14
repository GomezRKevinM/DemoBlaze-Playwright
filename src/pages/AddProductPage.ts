import { Page, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { logger } from '../utils/logger';

const BASE_URL = process.env.BASE_URL || process.env.URL || 'https://www.demoblaze.com';

export class AddProduct {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(BASE_URL);
  }

  async addProduct(category: string, name: string) {
    // Realizar login (si prefieres, mover esto a fixtures en los tests)
    const login = new LoginPage(this.page);
    await login.goto();
    await login.login('admin', 'admin');
    await login.assertLoggedIn();

    await this.page.click(`a:has-text("${category}")`);
    await this.page.click(`a:has-text("${name}")`);

    // Esperar al diálogo antes de ejecutar la acción que lo dispara
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.page.click('a:has-text("Add to cart")');
    const dialog = await dialogPromise;
    logger.info(`Dialog message: ${dialog.message()}`);
    await dialog.accept();

    logger.info(`Producto "${name}" agregado al carrito.`);
  }

  async assertProductAdded(name: string) {
    await this.page.click('a#cartur');
    const productInCart = this.page.locator(`td:has-text("${name}")`).first();
    await expect(productInCart).toBeVisible();
  }
}