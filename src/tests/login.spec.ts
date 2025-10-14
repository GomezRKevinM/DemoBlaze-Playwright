import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { logger } from '../utils/logger';

test('usuario puede iniciar sesión', async ({ page }) => {
  logger.info('Iniciando prueba de inicio de sesión...');
  const login = new LoginPage(page);
  await login.goto();
  await login.login('admin', 'admin');
  await login.assertLoggedIn();
});
