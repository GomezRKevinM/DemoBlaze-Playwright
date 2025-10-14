import { test } from "@playwright/test";
import { PurchasePage } from "../pages/purcharsePage";


test("Usuario inicia sesión, agrega un producto y completa la compra", async ({ page }) => {
  const purchase = new PurchasePage(page);
  await purchase.goto();
  await purchase.completePurchase();
});