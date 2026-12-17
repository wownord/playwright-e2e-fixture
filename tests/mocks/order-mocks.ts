import { Page } from '@playwright/test'
import { orderPath } from '../../config/env-data'

export type OrderStatus = 'OPEN' | 'ACCEPTED' | 'INPROGRESS' | 'DELIVERED'

export interface MockOrder {
  status: OrderStatus
  courierId: number | null
  customerName: string
  customerPhone: string
  comment: string
  id: number
}

export const DELIVERED_ORDER: MockOrder = {
  status: 'DELIVERED',
  courierId: 7,
  customerName: 'Mocked Customer',
  customerPhone: '+37255555555',
  comment: 'mocked delivered order',
  id: 7777,
}

// GET /orders/{id} -> mocked order; other requests (login, create order) go to the real backend
export async function mockGetOrder(page: Page, order: MockOrder): Promise<void> {
  await page.route(`**${orderPath}/*`, async (route) => {
    if (route.request().method() === 'GET') {
      await route.fulfill({ status: 200, contentType: 'application/json', json: order })
    } else {
      await route.continue()
    }
  })
}
