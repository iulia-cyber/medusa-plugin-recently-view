import { MedusaService } from "@medusajs/framework/utils"
import type { Context } from "@medusajs/types"
import { ProductView } from "./models/product-view"

const DEFAULT_MAX_ITEMS = 20
const DEFAULT_TTL_DAYS = 30

export default class ProductViewModuleService extends MedusaService({
  ProductView,
}) {
  /**
   * Record a product view. Call this when a customer views a product page.
   * @param productId - The product ID that was viewed
   * @param options - Optional customerId (logged-in) or sessionId (anonymous)
   */
  async recordView(
    productId: string,
    options: {
      customerId?: string
      sessionId?: string
    } = {},
    context: Context = {}
  ): Promise<void> {
    const { customerId, sessionId } = options

    if (!customerId && !sessionId) {
      throw new Error("Either customerId or sessionId must be provided")
    }

    await (this as any).createProductViews(
      [
        {
          product_id: productId,
          customer_id: customerId ?? null,
          session_id: sessionId ?? null,
          viewed_at: new Date(),
        },
      ],
      context
    )
  }

  /**
   * Get recently viewed product IDs, ordered by most recent first.
   * @param options - Filter by customerId or sessionId
   * @param limit - Max number of products to return (default: 20)
   */
  async getRecentProductIds(
    options: {
      customerId?: string
      sessionId?: string
    },
    limit: number = DEFAULT_MAX_ITEMS,
    context: Context = {}
  ): Promise<string[]> {
    const { customerId, sessionId } = options

    if (!customerId && !sessionId) {
      return []
    }

    // Prefer customerId when both provided - records have either customer_id OR session_id
    const filters: Record<string, unknown> = {}
    if (customerId) {
      filters.customer_id = customerId
    } else if (sessionId) {
      filters.session_id = sessionId
    }

    const ttlDate = new Date()
    ttlDate.setDate(ttlDate.getDate() - DEFAULT_TTL_DAYS)

    const views = await (this as any).listProductViews(
      {
        ...filters,
        viewed_at: { $gte: ttlDate },
      },
      {
        take: limit * 2, // Fetch extra to deduplicate
        order: { viewed_at: "DESC" },
      },
      context
    )

    // Deduplicate by product_id, keeping most recent
    const seen = new Set<string>()
    const productIds: string[] = []
    for (const view of views) {
      if (!seen.has(view.product_id) && productIds.length < limit) {
        seen.add(view.product_id)
        productIds.push(view.product_id)
      }
    }

    return productIds
  }
}
