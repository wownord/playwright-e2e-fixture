# Test Automation Template

This project is a **Test Automation Template** designed for the course at **[Tallinn Learning School](https://www.tallinn-learning.ee)**. It is intended for learning and practicing:

- Writing **End-to-End (E2E) Tests**.
- Using **Fixtures** with **Playwright**.

## Configuration Instructions

### Step 1: Rename the File
Rename the provided `prod.env.example` file to `prod.env` in the root directory of the project.

### Step 2: Fill in the Values
Open the `prod.env` file and fill in the following fields with the required configuration values:

- **TEST_USERNAME**: The username for the service.
- **TEST_PASSWORD**: The password for the service.
- **URL**: The base URL for the service.
- **BASE_API** The base URL for API requests

## Homework 23: `mainPage` fixture

`tests/fixtures/delivery.fixture.ts` has three fixtures:

- `auth` — gets a JWT through the API (`POST /login/student`).
- `orderId` — creates an order through the API with the JWT from `auth`.
- `mainPage` — prepared main page:
  - mock of the order search (`GET /orders/{id}`) that returns an order in status `DELIVERED` (`tests/mocks/order-mocks.ts`);
  - reuses the `auth` fixture and puts the JWT into `localStorage` (`jwt`) before the app starts;
  - opens the page and returns the `MainPage` page object.

Page objects: `tests/pages` (`BasePage` → `MainPage`, `OrderFoundPage`).
Tests: `tests/ui/e2e-main-page-fixture.spec.ts`.

Run in UI mode: `npx playwright test --ui`
