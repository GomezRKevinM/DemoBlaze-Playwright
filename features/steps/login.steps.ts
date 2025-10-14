import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Page, Browser, expect } from '@playwright/test';

let browser: Browser;
let page: Page;

setDefaultTimeout(60 * 1000);

Given('estoy en la página de login', async () => {
  browser = await chromium.launch();
  const context = await browser.newContext();
  page = await context.newPage();
  await page.goto('https://www.demoblaze.com');
  await page.click('a#login2');
});

When('ingreso usuario y contraseña válidos', async () => {
  await page.fill('#loginusername', 'admin');
  await page.fill('#loginpassword', 'admin');
  await page.click('button:has-text("Log in")');
});

Then('debería ver el dashboard', async () => {
  await page.waitForSelector('#nameofuser', { timeout: 5000 });
  await browser.close();
});