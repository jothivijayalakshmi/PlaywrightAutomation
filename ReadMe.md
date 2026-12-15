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