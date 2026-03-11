import { expect, test } from '@playwright/test';

test('fluxo principal do ShapeUp', async ({ page }) => {
  await page.goto('/register');
  await expect(page.getByText('Criar conta de gestao')).toBeVisible();

  await page.getByLabel('Nome completo').fill('Gestor ShapeUp');
  await page.getByLabel('E-mail').fill('gestor@shapeup.com');
  await page.getByLabel('CPF').fill('11144477735');
  await page.getByLabel('Senha').fill('ShapeUp@123');
  await page.getByLabel('Confirmar senha').fill('ShapeUp@123');
  await page.getByRole('button', { name: 'Cadastrar e entrar' }).click();

  await expect(page.getByText('Dashboard de performance')).toBeVisible();
});
