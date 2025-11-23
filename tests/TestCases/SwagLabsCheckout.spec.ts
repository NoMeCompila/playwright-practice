import { test, expect } from '@playwright/test';
import { Login } from '../Pages/Login';
import { Inventory } from '../Pages/Inventory';
import { Cart } from '../Pages/Cart';
import { Checkout } from '../Pages/Checkout';
import { Overview } from '../Pages/Overview';
import { Complete } from '../Pages/Complete';


let loginPage: Login;
let inventoryPage: Inventory;
let cartPage: Cart;
let checkoutPage: Checkout;
let overviewPage: Overview;
let completePage: Complete;

test.beforeEach(async ({ page }) => {
  loginPage = new Login(page);
  inventoryPage = new Inventory(page);
  cartPage = new Cart(page);
  checkoutPage = new Checkout(page);
  overviewPage = new Overview(page);
  completePage = new Complete(page);
});


test('HPF-009 - Checkout Exitoso', async ({ page }) => {
  await test.step('El usuario ha iniciado sesión exitosamente como standard_user', async () => {
        await page.goto('https://www.saucedemo.com/');
        await expect(page).toHaveTitle("Swag Labs");
        expect(loginPage.usernameTxt).toBeVisible();
        await loginPage.fillUsername('standard_user');
        expect(loginPage.usernameTxt).toHaveValue('standard_user');
        expect(loginPage.passwordTxt).toBeVisible();
        await loginPage.fillPassword('secret_sauce');
        expect(loginPage.passwordTxt).toHaveValue('secret_sauce');
        expect(loginPage.loginBtn).toBeVisible();
        await loginPage.clickLogin();
  });
  
  await test.step('Agrega dos productos diferentes al carrito', async () => {
    expect(inventoryPage.bikeLightAddButton).toBeVisible();
    await inventoryPage.addBikeLightToCart();
    expect(inventoryPage.labsAddButton).toBeVisible();
    await inventoryPage.addLabsToCart();
    expect(inventoryPage.cartButton).toBeVisible();
    expect(inventoryPage.cartButton).toHaveText('2');
  });

  await test.step('Navega al carrito y hace clic en "CHECKOUT"', async () => {
    await inventoryPage.goToCart();
    expect(cartPage.cartTitle).toHaveText('Your Cart');
    expect(cartPage.checkoutBtn).toBeVisible();
    await cartPage.checkoutBtn.click();
  });
  
  await test.step('Completa el formulario de envío (nombre, apellido, código postal)', async () => {
    expect(checkoutPage.checkoutTitle).toHaveText('Checkout: Your Information');
    expect(checkoutPage.firstNameTxt).toBeVisible();
    await checkoutPage.fillFirstName('Juan');
    expect(checkoutPage.firstNameTxt).toHaveValue('Juan');
    expect(checkoutPage.lastNameTxt).toBeVisible();
    await checkoutPage.fillLastName('Perez');
    expect(checkoutPage.lastNameTxt).toHaveValue('Perez');
    expect(checkoutPage.postalCodeTxt).toBeVisible();
    await checkoutPage.fillPostalCode('12345');
    expect(checkoutPage.postalCodeTxt).toHaveValue('12345');
    expect(checkoutPage.continueBtn).toBeVisible();
    await checkoutPage.continueBtn.click();
  });

  await test.step('Confirmar overview', async () => {
    expect(overviewPage.overviewTitle).toHaveText('Checkout: Overview');
    expect(overviewPage.finishBtn).toBeVisible();
    await overviewPage.finishBtn.click();
  });
  
  await test.step('Confirma la orden en la página de resumen', async () => {
    expect(completePage.completeTitle).toHaveText('Checkout: Complete!');
    expect(completePage.completeMsg).toHaveText('Thank you for your order!');
    await completePage.backHomeBtn.click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  });
  
});
