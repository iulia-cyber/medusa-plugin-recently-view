import {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { PRODUCT_VIEW_MODULE } from "../../../../modules/product-view"

/**
 * GET /store/product-views/recent
 * Get recently viewed product IDs for the current customer or session.
 *
 * Query: ?limit=20&session_id=xxx
 * - limit: max products to return (default 20)
 * - session_id: required for anonymous users; omit if customer is logged in
 */
export async function GET(
  req: MedusaRequest,
  res: MedusaResponse
): Promise<void> {
  const productViewService = req.scope.resolve(PRODUCT_VIEW_MODULE)
  const { limit = "20", session_id } = req.query ?? {}

  const auth = (req as { auth_context?: { actor_id?: string } }).auth_context
  const customerId = auth?.actor_id
  const sessionId = typeof session_id === "string" && session_id.trim() ? session_id.trim() : undefined

  if (!customerId && !sessionId) {
    res.status(400).json({
      message: "Either log in or provide session_id query parameter",
    })
    return
  }

  const limitNum = Math.min(Math.max(parseInt(String(limit), 10) || 20, 1), 50)

  try {
    const productIds = await productViewService.getRecentProductIds(
      {
        customerId: customerId ?? undefined,
        sessionId,
      },
      limitNum,
      {}
    )

    res.json({ product_ids: productIds })
  } catch (err) {
    res.status(500).json({
      message: err instanceof Error ? err.message : "Failed to get recent views",
    })
  }
}
