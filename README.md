# Playwright Automation Examples - UI Test Automation

This repository contains automated UI test examples built with **Playwright** and **TypeScript**.
Report_Example:
<img width="1242" height="873" alt="image" src="https://github.com/user-attachments/assets/47a1db25-4f23-4fdb-9292-049482334bb3" />


The test scenario automates an end-to-end e-commerce flow on **Amazon.com.tr** using **Playwright** with **TypeScript** following the **Page Object Model (POM)** design pattern.

---

## 🛠️ Tech Stack & Tools

- **Framework:** [Playwright Test](https://playwright.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) / Node.js
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** Playwright Built-in HTML Reporter
- **CI/CD:** GitHub Actions workflow configured

---

## 🏗️ Project Architecture & Approach

### 1. Page Object Model (POM)
The framework strictly separates test logic from page implementation details:
- **`pages/`**: Contains page classes encapsulating selectors and business actions.
- **`tests/`**: Contains test specs structured with readable `test.step()` blocks mapping 1-to-1 to the end-to-end user flow steps.

```
├── pages/
│   ├── HomePage.ts            # Navigation, title verification, cookie consent, search
│   ├── SearchResultsPage.ts   # Result header verification, first product locator, navigation
│   ├── ProductDetailPage.ts   # Product title check, price extraction, cart actions
│   └── CartPage.ts            # Cart heading check, subtotal extraction, price assertion
├── tests/
│   └── amazonCartPriceValidation.spec.ts  # 8-step end-to-end test scenario
├── playwright.config.ts       # Test runner configuration
└── README.md
```

> **Architecture Note:**  
> Page objects are instantiated directly within the test for simplicity and clear readability. In larger test suites, custom Playwright fixtures can be used to inject these page objects automatically.

### 2. Locator Strategy
- **Interactive Elements:** Prioritized user-facing accessible locators (`getByRole`, `getByLabel`) for interactive elements such as buttons, search inputs, and page headings.
- **Price & Data Elements:** Because raw price labels lack semantic accessibility roles, targeted stable component IDs (`#sc-subtotal-amount-buybox`) and designated component classes (`.aok-offscreen`, `#corePriceDisplay_desktop_feature_div`), strictly avoiding brittle XPath expressions or auto-generated dynamic CSS hashes.
- **Dynamic Assertions:** Employed regular expressions for title and breadcrumb validations to ensure resilience across marketing banners and locale variations.

---

## ⚠️ Challenges Encountered & Solutions

| Challenge | Why it happens | Solution |
| :--- | :--- | :--- |
| **Dynamic Price DOM Structure** | Amazon updates price widgets (Apex Price) where `.a-offscreen` can sometimes be an empty spacer, placing real text in `.aok-offscreen`. | Combined multi-selector locator filtered by regex `/\d/` and retrieved text via `textContent()` after verifying DOM attachment (`toBeAttached()`). |
| **Hidden Whitespace & `&nbsp;` in Prices** | Price strings contain non-breaking spaces (`\u00a0`) or leading/trailing whitespace (`" 250.799,00 TL "`). | Sanitized and trimmed strings before assertion to ensure exact match. |
| **Flaky Cookie Popups** | Cookie banner appears dynamically and may not be present on every session or IP. | Wrapped cookie acceptance in a non-blocking `try/catch` with a short visibility timeout (`3000ms`), preventing unnecessary test failures. |
| **Variants & "Add to Cart" on List Pages** | In search listings, configurable products (like MacBooks) often lack a direct "Add to cart" button. | Targeted the first product having a valid price, navigated to the full detail page (`#productTitle`), and performed cart actions from the primary buy-box. |
| **Anti-Bot Interstitials ("Alışverişe Devam Et")** | Repeated automated test runs from the same IP can trigger Amazon's bot checkpoint splash screen before loading the home page. | Registered Playwright's native `page.addLocatorHandler()` on the continue button to automatically dismiss the barrier whenever it appears, without blocking normal test execution. |
