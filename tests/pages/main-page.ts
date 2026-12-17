import { expect, Locator, Page, test } from '@playwright/test'
import { SERVICE_URL } from '../../config/env-data'
import { BasePage } from './base-page'
import { OrderFoundPage } from './order-found-page'

// main page ("Create order") of an authorized user
export class MainPage extends BasePage {
  readonly statusButton: Locator
  readonly logoutButton: Locator
  readonly searchOrderInput: Locator
  readonly searchOrderSubmitButton: Locator
  readonly nameField: Locator
  readonly phoneField: Locator
  readonly commentField: Locator
  readonly createOrderButton: Locator
  readonly successPopupOkButton: Locator

  constructor(page: Page) {
    super(page)
    this.statusButton = page.getByTestId('openStatusPopup-button')
    this.logoutButton = page.getByTestId('logout-button')
    this.searchOrderInput = page.getByTestId('searchOrder-input')
    this.searchOrderSubmitButton = page.getByTestId('searchOrder-submitButton')
    this.nameField = page.getByTestId('username-input')
    this.phoneField = page.getByTestId('phone-input')
    this.commentField = page.getByTestId('comment-input')
    this.createOrderButton = page.getByTestId('createOrder-button')
    this.successPopupOkButton = page.getByTestId('orderSuccessfullyCreated-popup-ok-button')
  }

  async open(): Promise<void> {
    await test.step('Open main page', async () => {
      await this.page.goto(SERVICE_URL)
    })
  }

  async verifyIsOpened(): Promise<void> {
    await test.step('Verify main page of an authorized user is opened', async () => {
      for (const element of [
        this.statusButton,
        this.logoutButton,
        this.nameField,
        this.phoneField,
        this.createOrderButton,
      ]) {
        await this.checkElementVisibility(element)
      }
    })
  }

  async createOrder(name: string, phone: string, comment = ''): Promise<void> {
    await test.step('Create order through UI', async () => {
      await this.fillElement(this.nameField, name)
      await this.fillElement(this.phoneField, phone)
      await this.fillElement(this.commentField, comment)
      await this.clickElement(this.createOrderButton)
      await expect(this.successPopupOkButton).toBeVisible()
    })
  }

  async searchOrder(orderId: number | string): Promise<OrderFoundPage> {
    await test.step(`Search order by tracking code: ${orderId}`, async () => {
      await this.clickElement(this.statusButton)
      await this.fillElement(this.searchOrderInput, String(orderId))
      await this.clickElement(this.searchOrderSubmitButton)
    })
    return new OrderFoundPage(this.page)
  }
}
