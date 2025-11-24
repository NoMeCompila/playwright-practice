import { type Locator, type Page } from '@playwright/test';

export class Cart {
    readonly page: Page;
    readonly cartTitle: Locator;
    readonly continueShoppingBtn: Locator;
    readonly checkoutBtn: Locator;
    readonly removeBikeLightBtn: Locator;


    constructor(page: Page) {
        this.page = page;
        this.cartTitle = page.locator('[data-test="title"]');
        this.continueShoppingBtn = page.locator('[data-test="continue-shopping"]');
        this.checkoutBtn = page.locator('[data-test="checkout"]');
        this.removeBikeLightBtn = page.locator('[data-test="remove-sauce-labs-bike-light"]');
    }


    async removeBikeLightFromCart() {
        await this.removeBikeLightBtn.click();
    }
}