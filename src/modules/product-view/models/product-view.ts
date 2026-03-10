import { model } from "@medusajs/framework/utils"

export const ProductView = model
  .define("product_view", {
    id: model.id().primaryKey(),
    product_id: model.text(),
    customer_id: model.text().nullable(),
    session_id: model.text().nullable(),
    viewed_at: model.dateTime(),
  })
  .indexes([
    {
      on: ["customer_id", "viewed_at"],
      where: "customer_id IS NOT NULL",
    },
    {
      on: ["session_id", "viewed_at"],
      where: "session_id IS NOT NULL",
    },
  ])
