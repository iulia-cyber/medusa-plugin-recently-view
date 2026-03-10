import {
  MedusaRequest,
  MedusaResponse,
} from "@medusajs/framework/http"
import { PRODUCT_VIEW_MODULE } from "../../../modules/product-view"

/**
 * POST /store/product-views
 * Record a product view. Call when a customer views a product page.
 *
 * Body: { product_id: string, session_id?: string }
 * - product_id: required
 * - session_id: required for anonymous users; omit if customer is logged in (customer_id from auth)
 */
export async function POST(
  req: MedusaRequest<{ product_id: string; session_id?: string }>,
  res: MedusaResponse
): Promise<void> {
  const productViewService = req.scope.resolve(PRODUCT_VIEW_MODULE)
  const { product_id, session_id } = req.body ?? {}

  if (!product_id || typeof product_id !== "string") {
    res.status(400).json({
      message: "product_id is required",
    })
    return
  }

  const auth = (req as { auth_context?: { actor_id?: string } }).auth_context
  const customerId = auth?.actor_id
  const sessionId = session_id && String(session_id).trim() ? String(session_id).trim() : undefined

  if (!customerId && !sessionId) {
    res.status(400).json({
      message: "Either log in or provide session_id for anonymous tracking",
    })
    return
  }

  try {
    await productViewService.recordView(
      product_id,
      {
        customerId: customerId ?? undefined,
        sessionId,
      },
      {}
    )
    res.status(201).json({ success: true })
  } catch (err) {
    res.status(500).json({
      message: err instanceof Error ? err.message : "Failed to record view",
    })
  }
}
