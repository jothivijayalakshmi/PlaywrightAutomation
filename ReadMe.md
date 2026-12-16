playwright - core:
It contains only Automation API (Chromium, Firefox, Weebkit)
IT does not contains test runner, browser details

playwright:
Depends on playwright core - It contains automation API
It adds the playwright CLI(npx playwright install, codegen, show-trace etc)
It knows how to download and manage the browsers Playwright expects

playwright/test:
It is a full test framework built on top of the core library.
It includes Automation API + write + run + trace + end to end tests
the engine + a complete test framework: runner, assertions, fixtures, parallelism, reporting, and tooling.

## Page fixture vs browser context

- The `page` fixture gives each test one ready-to-use page, already created
  inside its own context by Playwright.
- A browser context is a separate session container (like an incognito profile)
  that holds its own cookies, local storage and pages.
- A fresh context starts with isolated state, so nothing typed or stored in
  another context is visible in it.