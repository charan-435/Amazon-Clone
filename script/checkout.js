import {RenderOrderSummary} from "./checkout/ordersummary.js"
import { RenderPaymentSummary } from "./checkout/paymentsummary.js"
import { LoadProductsFetch } from "../data/products.js"

import "../data/backendprac.js"


LoadProductsFetch().then(()=>{
    RenderPaymentSummary()
    RenderOrderSummary()
})

// LoadProducts(()=>{
//     RenderPaymentSummary()
//     RenderOrderSummary()
// })
