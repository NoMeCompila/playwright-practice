import { type Locator, type Page } from '@playwright/test';

export class Complete {
    readonly page: Page;
    readonly completeTitle: Locator;
    readonly backHomeBtn: Locator;
    readonly completeImg: Locator;
    readonly completeMsg: Locator;

    constructor(page: Page) {
        this.page = page;
        this.completeTitle = page.locator('[data-test="title"]');
        this.backHomeBtn = page.locator('[data-test="back-to-products"]');
        this.completeImg = page.locator('[data-test="pony-express"]')
        this.completeMsg = page.locator('[data-test="complete-header"]')
    }
}
