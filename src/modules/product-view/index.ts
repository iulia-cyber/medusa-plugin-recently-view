import ProductViewModuleService from "./service"
import { Module } from "@medusajs/framework/utils"

export const PRODUCT_VIEW_MODULE = "productViewModule"

export default Module(PRODUCT_VIEW_MODULE, {
  service: ProductViewModuleService,
})
