import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly cartHeading: Locator;
    readonly subtotalPriceLocator: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartHeading = page.getByRole('heading', { name: 'Alışveriş Sepeti' });
        this.subtotalPriceLocator = page.locator('#sc-subtotal-amount-buybox');
    }

    async verifyCartPageOpened() {
        await expect(this.cartHeading).toBeVisible({ timeout: 10000 });
    }

    async getSubtotalPrice(): Promise<string> {
        await expect(this.subtotalPriceLocator).toBeAttached();
        const subtotal = (await this.subtotalPriceLocator.textContent()) ?? '';
        expect(subtotal).not.toBe('');
        return subtotal;
    }

    async verifyCartTotalEquals(expectedPrice: string) {
        const actualSubtotal = await this.getSubtotalPrice();
        expect(expectedPrice.trim()).toBe(actualSubtotal.trim());
    }
}
