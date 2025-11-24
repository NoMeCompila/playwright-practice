import { type Locator, type Page } from '@playwright/test';

export class Checkout {
    readonly page: Page;
    readonly checkoutTitle: Locator;
    readonly firstNameTxt: Locator;
    readonly lastNameTxt: Locator;
    readonly postalCodeTxt: Locator;
    readonly continueBtn: Locator;
    readonly cancelBtn: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.checkoutTitle = page.locator('[data-test="title"]');
        this.firstNameTxt = page.locator('[data-test="firstName"]');
        this.lastNameTxt = page.locator('[data-test="lastName"]');
        this.postalCodeTxt = page.locator('[data-test="postalCode"]');
        this.continueBtn = page.locator('[data-test="continue"]');
        this.cancelBtn = page.locator('[data-test="cancel"]');
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async fillFirstName(firstName: string) {
        await this.firstNameTxt.fill(firstName);
    }

    async fillLastName(lastName: string) {
        await this.lastNameTxt.fill(lastName);
    }

    async fillPostalCode(postalCode: string) {
        await this.postalCodeTxt.fill(postalCode);
    }

    async clickContinue() {
        await this.continueBtn.click();
    }
}
