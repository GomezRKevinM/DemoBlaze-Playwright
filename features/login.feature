Feature: Login
  Scenario: Usuario inicia sesión exitosamente
    Given estoy en la página de login
    When ingreso usuario y contraseña válidos
    Then debería ver el dashboard