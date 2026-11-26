import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { ProductDetailPage } from '../pages/ProductDetailPage';
import { CartPage } from '../pages/CartPage';

test('Amazon - Add Product to Cart and Validate Price', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const productDetailPage = new ProductDetailPage(page);
    const cartPage = new CartPage(page);

    const searchTerm = 'MacBook Pro';
    let savedProductPrice = '';

    // 1. Visit https://www.amazon.com.tr and check Amazon home page is opened or not.
    await test.step('1. Visit Amazon home page and verify it is opened', async () => {
        await homePage.navigate();
        await homePage.verifyHomePageOpened();
    });

    // 2. Confirm the cookies popup if it occurred.
    await test.step('2. Confirm cookies popup if it appears', async () => {
        await homePage.acceptCookiesIfPresent();
    });

    // 3. Type "MacBook Pro" into the search bar on the home page.
    await test.step('3. Type search term into search bar and search', async () => {
        await homePage.searchProduct(searchTerm);
        await searchResultsPage.verifySearchResults(searchTerm);
    });

    // 4. Find the first element in the results page.
    await test.step('4. Find the first element in results page', async () => {
        await searchResultsPage.verifyFirstProductVisible();
    });

    // 5. Click the first element in results page, navigate to product's detail page.
    await test.step('5. Click first element and navigate to product detail page', async () => {
        await searchResultsPage.clickFirstProduct();
        await productDetailPage.verifyProductDetailPageOpened();
    });

    // 6. Find the product price on the detail page, save it for further validation.
    await test.step('6. Find product price on detail page and save for validation', async () => {
        savedProductPrice = await productDetailPage.getProductPrice();
    });

    // 7. Add the product to cart and navigate to cart page.
    await test.step('7. Add product to cart and navigate to cart page', async () => {
        await productDetailPage.addToCart();
        await productDetailPage.goToCart();
        await cartPage.verifyCartPageOpened();
    });

    // 8. Validate the cart total price equals to product price.
    await test.step('8. Validate cart total price equals product price', async () => {
        await cartPage.verifyCartTotalEquals(savedProductPrice);
    });
});
