import { Page, Locator, expect } from '@playwright/test';

export class HomePage {
    readonly page: Page;
    readonly acceptCookiesButton: Locator;
    readonly searchBox: Locator;

    constructor(page: Page) {
        this.page = page;
        this.acceptCookiesButton = page.getByRole('button', { name: /Kabul Et/i });
        this.searchBox = page.getByRole('searchbox', { name: /Amazon\.com\.tr araması yapın/i });
    }

    async navigate() {
        // Automatically dismiss Amazon bot barrier if displayed
        await this.page.addLocatorHandler(
            this.page.getByRole('button', { name: /Alışverişe Devam Et/i }),
            async (button) => {
                await button.click();
            }
        );

        await this.page.goto('https://www.amazon.com.tr', { waitUntil: 'domcontentloaded' });
    }

    async verifyHomePageOpened() {
        await expect(this.page).toHaveTitle(/Amazon\.com\.tr/i);
    }

    async acceptCookiesIfPresent() {
        try {
            await this.acceptCookiesButton.waitFor({ state: 'visible', timeout: 3000 });
            await this.acceptCookiesButton.click();
        } catch {
            // Proceed if the cookies banner does not appear
        }
    }

    async searchProduct(term: string) {
        await this.searchBox.fill(term);
        await this.searchBox.press('Enter');
    }
}
