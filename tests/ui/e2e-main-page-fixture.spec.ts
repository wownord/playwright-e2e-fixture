import { faker } from '@faker-js/faker'
import { DELIVERED_ORDER } from '../mocks/order-mocks'
import { test } from '../fixtures/delivery.fixture'

test('authorized user sees the main page (mainPage fixture)', async ({ mainPage }) => {
  await mainPage.verifyIsOpened()
})

test('search order in status DELIVERED (mainPage fixture with mock)', async ({ mainPage }) => {
  const orderFoundPage = await mainPage.searchOrder(DELIVERED_ORDER.id)

  await orderFoundPage.verifyOrderDetails(
    DELIVERED_ORDER.customerName,
    DELIVERED_ORDER.customerPhone,
    DELIVERED_ORDER.comment,
  )
  await orderFoundPage.verifyCurrentStatus('DELIVERED')
})

test('create order on the main page (mainPage fixture)', async ({ mainPage }) => {
  await mainPage.createOrder(faker.person.firstName(), faker.string.numeric(8), 'fixture test')
})
