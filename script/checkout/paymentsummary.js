import { cart, CartQuantity } from "../../data/cart.js";
import { DeliveryOptions, GetDeliveryOption } from "../../data/deliveryoptions.js";
import { GetProduct, products ,LoadProducts} from "../../data/products.js";
import { FormatCurrency } from "../utils/money.js";


LoadProducts(RenderPaymentSummary)

export function RenderPaymentSummary() {
  let CartPrice = 0,
    TotalShipping = 0;
  cart.forEach((item) => {
    const product = GetProduct(item.ProductId);
    CartPrice += item.quantity * product.priceCents;
    const option = GetDeliveryOption(item.DeliveryOptionId);
    TotalShipping += option.Price;
  });

  const TotalBeforeTax = CartPrice + TotalShipping;
  const TaxPercent = 18;
  const Tax = 0.18 * TotalBeforeTax;
  const OrderTotal = Tax + TotalBeforeTax;

  document.querySelector(
    ".js-payment-summary"
  ).innerHTML = `<div class="payment-summary-title">Order Summary</div>

          <div class="payment-summary-row">
            <div>Items (${CartQuantity()}):</div>
            <div class="payment-summary-money">$${FormatCurrency(
              CartPrice
            )}</div>
          </div>

          <div class="payment-summary-row">
            <div>Shipping &amp; handling:</div>
            <div class="payment-summary-money">$${FormatCurrency(
              TotalShipping
            )}</div>
          </div>

          <div class="payment-summary-row subtotal-row">
            <div>Total before tax:</div>
            <div class="payment-summary-money">$${FormatCurrency(
              TotalBeforeTax
            )}</div>
          </div>

          <div class="payment-summary-row">
            <div>Estimated tax (${TaxPercent}%):</div>
            <div class="payment-summary-money">$${FormatCurrency(Tax)}</div>
          </div>

          <div class="payment-summary-row total-row">
            <div>Order total:</div>
            <div class="payment-summary-money">$${FormatCurrency(
              OrderTotal
            )}</div>
          </div>

          <button class="place-order-button button-primary">
            Place your order
          </button>
`;
}
