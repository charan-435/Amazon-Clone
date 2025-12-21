import {RenderOrderSummary} from "./checkout/ordersummary.js"
import { RenderPaymentSummary } from "./checkout/paymentsummary.js"
import { LoadProducts } from "../data/products.js"

import "../data/backendprac.js"


LoadProducts(RenderOrderSummary)
LoadProducts(RenderPaymentSummary)