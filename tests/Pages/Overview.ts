import { type Locator, type Page } from '@playwright/test';

export class Overview {
    readonly page: Page;
    readonly overviewTitle: Locator;
    readonly finishBtn: Locator;
    readonly cancelBtn: Locator;

    constructor(page: Page) {
        this.page = page;
        this.overviewTitle = page.locator('[data-test="title"]');
        this.finishBtn = page.locator('[data-test="finish"]');
        this.cancelBtn = page.locator('[data-test="cancel"]');
    }
}
