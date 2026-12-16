# Playwright Automation Examples — UI Test Automation

[![Playwright Tests](https://github.com/muratpuraligil/Playwright-Automation-Examples/actions/workflows/playwright.yml/badge.svg)](https://github.com/muratpuraligil/Playwright-Automation-Examples/actions/workflows/playwright.yml)
[![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![Pattern: POM](https://img.shields.io/badge/Pattern-Page%20Object%20Model-blue.svg)](#)
[![CI: GitHub Actions](https://img.shields.io/badge/CI-GitHub%20Actions-2088FF?logo=githubactions&logoColor=white)](.github/workflows/playwright.yml)

End-to-end UI test automation suite built with **Playwright** and **TypeScript** following the **Page Object Model (POM)** design pattern. The automated scenario validates a full e-commerce journey on **Amazon.com.tr**—from search and product detail price extraction to cart addition and subtotal verification.

---

## 🛠️ Tech Stack & Tools

- **Framework:** [Playwright Test](https://playwright.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/) / Node.js
- **Design Pattern:** Page Object Model (POM)
- **Reporting:** Playwright Built-in HTML Reporter
- **CI/CD:** GitHub Actions workflow (`playwright.yml`) with HTML report artifact retention

---

## 🏗️ Project Architecture & Approach

### 1. Page Object Model (POM)
The framework strictly separates test orchestration from page selectors and UI interactions:
- **`pages/`**: Encapsulates locators, page readiness checks, and user actions per page.
- **`tests/`**: Contains readable specs structured with `test.step()` blocks mapping 1-to-1 to the end-to-end user journey.

```text
├── .github/workflows/
│   └── playwright.yml                    # CI pipeline running Playwright tests & uploading reports
├── pages/
│   ├── HomePage.ts                       # Navigation, anti-bot barrier handler, cookies, search
│   ├── SearchResultsPage.ts              # Breadcrumb check, priced product filtering, navigation
│   ├── ProductDetailPage.ts              # Product title check, price extraction, add to cart
│   └── CartPage.ts                       # Cart heading check, subtotal extraction, price assertion
├── tests/
│   └── amazonCartPriceValidation.spec.ts # 8-step end-to-end test scenario
├── playwright.config.ts                  # Test runner configuration
└── README.md
```

> **Architecture Note:**  
> Page objects are instantiated directly within the spec for clarity and low boilerplate. In larger multi-suite projects, custom Playwright fixtures (`test.extend`) can be introduced to inject page objects automatically.

### 2. Locator Strategy
- **Interactive Elements:** Prioritized user-facing accessible locators (`getByRole`) for buttons, search inputs, links, and headings.
- **Price & Data Elements:** Because raw price elements lack semantic accessibility roles, targeted stable component IDs (`#sc-subtotal-amount-buybox`, `#productTitle`) and designated widget classes (`.aok-offscreen`, `#corePriceDisplay_desktop_feature_div`), avoiding brittle XPath expressions or auto-generated CSS hashes.
- **Dynamic Assertions:** Employed regular expressions for home page title verification (`toHaveTitle`) and dynamic search-term text matching (`toContainText`) for search breadcrumb validation, avoiding brittle full-string equality across banners and locale changes.

---

## ⚠️ Challenges Encountered & Solutions

| Challenge | Why it happens | Solution |
| :--- | :--- | :--- |
| **Dynamic Price DOM Structure** | Amazon updates price widgets (Apex Price) where `.a-offscreen` can sometimes be an empty spacer, placing real text in `.aok-offscreen`. | Combined multi-selector locator filtered by regex `/\d/` and retrieved text via `textContent()` after verifying DOM attachment (`toBeAttached()`). |
| **Leading & Trailing Whitespace in Prices** | Price strings returned from DOM text content often carry surrounding whitespace (`" 250.799,00 TL "`). | Trimmed extracted price strings via `.trim()` before comparison to ensure consistent exact-match assertions. |
| **Flaky Cookie Popups** | Cookie banner appears dynamically and may not be present on every session or IP. | Wrapped cookie acceptance in a non-blocking `try/catch` with a short visibility timeout (`3000ms`), preventing unnecessary test failures. |
| **Variants & "Add to Cart" on List Pages** | In search listings, configurable products (like MacBooks) often lack a direct "Add to cart" button. | Targeted the first product having a valid price, navigated to the full detail page (`#productTitle`), and performed cart actions from the primary buy-box. |
| **Anti-Bot Interstitials ("Alışverişe Devam Et")** | Repeated automated test runs from the same IP can trigger Amazon's bot checkpoint splash screen before loading the home page. | Registered Playwright's native `page.addLocatorHandler()` on the continue button to automatically dismiss the barrier whenever it appears, without blocking normal test execution. |

---

## 📊 Sample HTML Report

<img width="1242" height="873" alt="Playwright HTML test report showing all 8 end-to-end test steps passing for Amazon add-to-cart and price validation" src="https://github.com/user-attachments/assets/47a1db25-4f23-4fdb-9292-049482334bb3" />

*Playwright HTML Report showing all 8 `test.step()` blocks passing with step-by-step execution timing.*

---

## 🚀 Getting Started

### Prerequisites
- Node.js (LTS recommended)
- npm

### Installation & Execution

```bash
# 1. Clone the repository
git clone https://github.com/muratpuraligil/Playwright-Automation-Examples.git
cd Playwright-Automation-Examples

# 2. Install dependencies
npm ci

# 3. Install Playwright Chromium browser
npx playwright install --with-deps chromium

# 4. Run tests (headless)
npx playwright test

# 5. Run tests in headed mode
npx playwright test --headed

# 6. Open the HTML test report
npx playwright show-report
```

---

## 👤 Author

**Murat Puralıgil** — Staff Software QA Engineer | ISTQB® CTFL | Test & Business Analysis | AI Agents & Automation

- **Email:** [muratpuraligil@gmail.com](mailto:muratpuraligil@gmail.com)
- **LinkedIn:** [linkedin.com/in/murat-puralıgil-720aa132](https://www.linkedin.com/in/murat-pural%C4%B1gil-720aa132)
- **GitHub:** [github.com/muratpuraligil](https://github.com/muratpuraligil)
