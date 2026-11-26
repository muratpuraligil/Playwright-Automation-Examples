import { Page, Locator, expect } from '@playwright/test';

export class ProductDetailPage {
    readonly page: Page;
    readonly productTitle: Locator;
    readonly productPriceLocator: Locator;
    readonly addToCartButton: Locator;
    readonly goToCartLink: Locator;

    constructor(page: Page) {
        this.page = page;
        this.productTitle = page.locator('#productTitle');
        this.productPriceLocator = page
            .locator(
                '#corePriceDisplay_desktop_feature_div .aok-offscreen, #corePriceDisplay_desktop_feature_div .a-price .a-offscreen, #corePrice_feature_div .a-price .a-offscreen'
            )
            .filter({ hasText: /\d/ })
            .first();
        this.addToCartButton = page.getByRole('button', { name: 'Sepete ekle' });
        this.goToCartLink = page
            .getByRole('navigation', { name: 'Birincil' })
            .getByRole('link', { name: 'Sepete Git' });
    }

    async verifyProductDetailPageOpened() {
        await expect(this.productTitle).toBeVisible({ timeout: 10000 });
    }

    async getProductPrice(): Promise<string> {
        await expect(this.productPriceLocator).toBeAttached();
        const price = (await this.productPriceLocator.textContent()) ?? '';
        expect(price).not.toBe('');
        return price;
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async goToCart() {
        await this.goToCartLink.click();
    }
}
