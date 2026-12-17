import { test as base } from '@playwright/test'
import { BASE_API, loginPath, orderPath } from '../../config/env-data'
import { LoginDto } from '../dto/login-dto'
import { OrderDto } from '../dto/order-dto'
import { DELIVERED_ORDER, mockGetOrder } from '../mocks/order-mocks'
import { MainPage } from '../pages/main-page'

type Fixtures = {
  auth: { jwt: string }
  orderId: string
  mainPage: MainPage
}

export const test = base.extend<Fixtures>({
  auth: async ({ request }, use) => {
    // Authorization fixture: Fetch JWT and provide it
    console.log('Init: getting jwt')
    const response = await request.post(`${BASE_API}${loginPath}`, {
      data: LoginDto.createLoginWithCorrectData(),
    })
    const jwt = await response.text()

    await use({ jwt })
  },

  orderId: async ({ auth, request }, use) => {
    // Order ID fixture: Create an order and expose the orderId
    const response = await request.post(`${BASE_API}${orderPath}`, {
      data: OrderDto.createOrderWithoutId(),
      headers: {
        Authorization: `Bearer ${auth.jwt}`,
      },
    })

    const responseData = await response.json()
    const orderId = responseData.id
    console.log('order created with id: ', orderId)
    await use(orderId)
  },

  mainPage: async ({ auth, page }, use) => {
    // Main page fixture:
    // 1. mock of the order search: the backend returns an order in status DELIVERED
    await mockGetOrder(page, DELIVERED_ORDER)
    // 2. reuse of the auth fixture: put the real JWT into localStorage before the app starts
    await page.addInitScript((token) => {
      localStorage.setItem('jwt', token)
    }, auth.jwt)
    // 3. open the page
    const mainPage = new MainPage(page)
    await mainPage.open()
    await mainPage.verifyIsOpened()

    await use(mainPage)
  },
})

export { expect } from '@playwright/test'
