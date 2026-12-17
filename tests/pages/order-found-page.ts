import { expect, Locator, Page, test } from '@playwright/test'
import { BasePage } from './base-page'

// order details page shown after a successful search
export class OrderFoundPage extends BasePage {
  readonly customerName: Locator
  readonly customerPhone: Locator
  readonly comment: Locator

  constructor(page: Page) {
    super(page)
    this.customerName = page.getByTestId('customerName-value')
    this.customerPhone = page.getByTestId('customerPhone-value')
    this.comment = page.getByTestId('comment-value')
  }

  // the current status has data-name "status-<STATUS>-active", all others "status-<STATUS>"
  activeStatus(status: string): Locator {
    return this.page.getByTestId(`status-${status}-active`)
  }

  async verifyCurrentStatus(status: string): Promise<void> {
    await test.step(`Verify current order status is ${status}`, async () => {
      await expect(this.activeStatus(status)).toBeVisible()
      await expect(this.page.locator('[data-name$="-active"]')).toHaveCount(1)
    })
  }

  async verifyOrderDetails(name: string, phone: string, comment: string): Promise<void> {
    await test.step('Verify order details', async () => {
      await expect(this.customerName).toHaveText(name)
      await expect(this.customerPhone).toHaveText(phone)
      await expect(this.comment).toHaveText(comment)
    })
  }
}
