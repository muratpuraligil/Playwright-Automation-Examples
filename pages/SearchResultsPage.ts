import { Page, Locator, expect } from '@playwright/test';

export class SearchResultsPage {
    readonly page: Page;
    readonly breadcrumbHeaderText: Locator;
    readonly firstProduct: Locator;

    constructor(page: Page) {
        this.page = page;
        this.breadcrumbHeaderText = page.locator('.s-breadcrumb-header-text');
        this.firstProduct = page
            .locator('[data-component-type="s-search-result"]')
            .filter({ has: page.locator('.a-price') })
            .first();
    }

    async verifySearchResults(term: string) {
        await expect(this.breadcrumbHeaderText).toContainText(`Aranan ürün: "${term}"`);
    }

    async verifyFirstProductVisible() {
        await expect(this.firstProduct).toBeVisible();
    }

    async clickFirstProduct() {
        await this.firstProduct.getByRole('heading').first().click();
    }
}
