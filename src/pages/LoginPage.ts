import { Page, expect } from '@playwright/test';

const BASE_URL = process.env.BASE_URL || process.env.URL || 'https://www.demoblaze.com';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto(BASE_URL);
  }

  async login(username: string, password: string) {
    await this.page.click('a#login2');
    await this.page.fill('#loginusername', username);
    await this.page.fill('#loginpassword', password);
    await this.page.getByRole('button', { name: /log in/i }).click();
  }

  async assertLoggedIn() {
    // en demoblaze aparece el selector #nameofuser con el nombre
    await expect(this.page.locator('#nameofuser')).toBeVisible();
  }
}