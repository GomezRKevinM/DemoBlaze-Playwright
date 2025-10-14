import { Page, expect } from '@playwright/test';
import { logger } from '../utils/logger';

const BASE_URL = process.env.BASE_URL || process.env.URL || 'https://www.demoblaze.com';

export class PurchasePage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(BASE_URL);
  }

  async completePurchase() {
    await this.page.waitForLoadState('domcontentloaded');
    await this.page.click('a#cartur');
    await this.page.click('button:has-text("Place Order")');

    await this.page.waitForSelector('#orderModal', { state: 'visible', timeout: 5000 });
    const nameInput = this.page.locator('input#name');
    await nameInput.waitFor({ state: 'visible', timeout: 5000 });
    await nameInput.fill('John Doe');
    await this.page.fill('input#country', 'USA');
    await this.page.fill('input#city', 'New York');
    await this.page.fill('input#card', '4111111111111111');
    await this.page.fill('input#month', '12');
    await this.page.fill('input#year', '2025');
    await this.page.click('button:has-text("Purchase")');

    await this.page.waitForSelector('.sweet-alert', { state: 'visible', timeout: 5000 });
    const confirmationText = await this.page.locator('.sweet-alert > h2').textContent();
    expect(confirmationText).toContain('Thank you for your purchase!');
    await this.page.click('button:has-text("OK")');
    logger.info(`Compra completada.`);
  }
}