import { type Locator, type Page } from '@playwright/test';

export class Detail {
    readonly page: Page;
    readonly title: Locator;
    readonly addToCartBtn: Locator;
    readonly backToProductsBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.title = page.locator('[data-test="inventory-item-name"]');
        this.addToCartBtn = page.locator('[data-test="add-to-cart"]');
        this.backToProductsBtn = page.locator('[data-test="back-to-products"]');
    }


    async addToCart() {
        await this.addToCartBtn.click();
    }

    async backToProducts() {
        await this.backToProductsBtn.click();
    }

}