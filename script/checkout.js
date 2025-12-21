import {RenderOrderSummary} from "./checkout/ordersummary.js"
import { RenderPaymentSummary } from "./checkout/paymentsummary.js"
import { LoadProducts } from "../data/products.js"

import "../data/backendprac.js"


new Promise((resolve)=>{
    LoadProducts(resolve)
}).then(()=>{
    RenderPaymentSummary()
    RenderOrderSummary()
})

// LoadProducts(()=>{
//     RenderPaymentSummary()
//     RenderOrderSummary()
// })
