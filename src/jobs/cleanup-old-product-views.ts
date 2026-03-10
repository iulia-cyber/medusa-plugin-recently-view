import type { MedusaContainer } from "@medusajs/types"
import { PRODUCT_VIEW_MODULE } from "../modules/product-view"

const TTL_DAYS = 30

export default async function cleanupOldProductViews(
  container: MedusaContainer
) {
  const productViewService = container.resolve(PRODUCT_VIEW_MODULE) as any

  const ttlDate = new Date()
  ttlDate.setDate(ttlDate.getDate() - TTL_DAYS)

  const oldViews = await productViewService.listProductViews(
    { viewed_at: { $lt: ttlDate } },
    { take: 1000 },
    {}
  )

  if (oldViews.length > 0) {
    const ids = oldViews.map((v: { id: string }) => v.id)
    await productViewService.deleteProductViews(ids, {})
  }
}

export const config = {
  name: "cleanup-old-product-views",
  schedule: "0 3 * * *", // Daily at 3 AM
}
