import { expect, Locator, Page, test } from '@playwright/test'

// common methods for all pages
export abstract class BasePage {
  readonly page: Page

  protected constructor(page: Page) {
    this.page = page
  }

  async checkElementVisibility(element: Locator): Promise<void> {
    await test.step(`Verify element is visible: ${element}`, async () => {
      await expect(element).toBeVisible()
    })
  }

  async clickElement(element: Locator): Promise<void> {
    await test.step(`Click element: ${element}`, async () => {
      await element.click()
    })
  }

  async fillElement(element: Locator, text: string): Promise<void> {
    await test.step(`Fill element: ${element}`, async () => {
      await element.fill(text)
    })
  }
}
