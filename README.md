# DemoBlaze con Playwright

Framework de automatización para DemoBlaze usando Playwright + TypeScript + Cucumber + Allure Reports.

## 📁 Estructura del Proyecto

```
DemoBlaze-Playwright/
├── src/
│   ├── pages/           # Page Objects
│   │   ├── LoginPage.ts
│   │   ├── AddProductPage.ts
│   │   └── PurchasePage.ts
│   ├── tests/           # Tests de Playwright
│   │   ├── login.spec.ts
│   │   ├── addProduct.spec.ts
│   │   └── buyProduct.spec.ts
│   ├── utils/
│   │   └── logger.ts    # Winston logger
│   └── fixtures/
│       └── cleanup.ts   # Fixture para limpiar sesión
├── features/           # Archivos Cucumber/Gherkin
│   ├── login.feature
│   └── steps/
│       └── login.steps.ts
├── playwright.config.ts # Configuración de Playwright
└── package.json
```

## 🔧 Configuración

### Prerequisitos
- Node.js 16 o superior
- NPM
- Allure Command Line (para reportes)

```bash
# Instalar dependencias
npm install

# Instalar Allure CLI globalmente
npm install -g allure-commandline
```

## 📝 Page Objects

### LoginPage
```typescript
// src/pages/LoginPage.ts
export class LoginPage {
  async login(username: string, password: string)
  async assertLoggedIn()
}
```

### AddProductPage
```typescript
// src/pages/AddProductPage.ts
export class AddProduct {
  async addProduct(category: string, name: string)
  async assertProductAdded(name: string)
}
```

### PurchasePage
```typescript
// src/pages/PurchasePage.ts
export class PurchasePage {
  async completePurchase()
}
```

## 🧪 Casos de Prueba

### Tests E2E (Playwright)
1. Login exitoso
2. Agregar producto al carrito
3. Flujo completo de compra

```typescript
// Ejemplo: src/tests/login.spec.ts
test('usuario puede iniciar sesión', async ({ page }) => {
  const login = new LoginPage(page);
  await login.goto();
  await login.login('admin', 'admin');
  await login.assertLoggedIn();
});
```

### Tests BDD (Cucumber)
```gherkin
# features/login.feature
Feature: Login
  Scenario: Usuario inicia sesión exitosamente
    Given estoy en la página de login
    When ingreso usuario y contraseña válidos
    Then debería ver el dashboard
```

## 🚀 Comandos Disponibles

### Comandos Básicos
```bash
# Ejecutar todos los tests
npx playwright test

# Ejecutar tests con UI
npx playwright test --ui

# Ejecutar solo en Chrome
npx playwright test --project=chromium

# Ejecutar archivo específico
npx playwright test example

# Ejecutar en modo debug
npx playwright test --debug

# Auto-generar tests
npx playwright codegen
```

### Scripts NPM
```bash
# Ejecutar tests
npm run test

# Ejecutar tests con UI
npm run test-ui

# Generar y abrir reporte Allure
npm run report

# Ejecutar tests BDD (Cucumber)
npm run cucumber
```

## 📊 Reportes

### Allure Report
1. Ejecuta los tests:
```bash
npm run test
```

2. Genera y abre el reporte:
```bash
npm run report
```

### Playwright HTML Report
```bash
npx playwright show-report
```

## 🔄 Limpieza de Sesión

El proyecto incluye un fixture para limpiar cookies y storage:

```typescript
import { test } from '../fixtures/cleanup';

test('mi prueba limpia', async ({ cleanedPage }) => {
  // cleanedPage ya tiene cookies y storage limpios
});
```

## 🛠️ Scripts en package.json

```json
{
  "scripts": {
    "test": "playwright test",
    "test-ui": "playwright test --ui",
    "report": "allure generate allure-results --clean && allure open allure-report",
    "cucumber": "cucumber-js --require-module ts-node/register --require features/steps/**/*.ts features/**/*.feature"
  }
}
```

## 📝 Notas Importantes

1. **Ejecución de Tests:**
   - Los tests de Playwright y Cucumber se ejecutan por separado
   - Usar `npm run test` para Playwright
   - Usar `npm run cucumber` para BDD

2. **Page Objects:**
   - Se pueden compartir entre Playwright y Cucumber
   - Mantienen la lógica de UI separada de los tests

3. **Reportes:**
   - Allure proporciona reportes detallados con screenshots
   - Playwright genera su propio reporte HTML

4. **Depuración:**
   - Usar `npm run test-ui` para modo UI
   - Los logs se guardan en la carpeta `logs/`
