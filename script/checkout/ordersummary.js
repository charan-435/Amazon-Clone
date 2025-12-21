import {
  cart,
  AddToCart,
  RemoveFromCart,
  CartQuantity,
  SaveCart,
  UpdateCartQuantity,
  UpdateDeliveryOption,
} from "../../data/cart.js";
import { GetProduct, products,LoadProducts } from "../../data/products.js";
import { FormatCurrency } from "../utils/money.js";
import dayjs from " https://unpkg.com/supersimpledev@8.5.0/dayjs/esm/index.js";
import { DeliveryOptions, GetDeliveryOption } from "../../data/deliveryoptions.js";
import { RenderPaymentSummary } from "./paymentsummary.js";


LoadProducts(RenderOrderSummary)

export function RenderOrderSummary() {
  let html = ``;
  cart.forEach((cartItem) => {
    const today = dayjs();
    const option = GetDeliveryOption(cartItem.DeliveryOptionId);
    const deliverydate = today
      .add(option.DeliveryDays, "days")
      .format("dddd, MMMM D");
    const product = GetProduct(cartItem.ProductId);
    html += `
    <div class="cart-item-container js-cart-item-container-${product.id}">
            <div class="delivery-date">
              Delivery date: ${deliverydate}
            </div>

            <div class="cart-item-details-grid">
              <img class="product-image"
                src=${product.image}>

              <div class="cart-item-details">
                <div class="product-name">
                  ${product.name}
                </div>
                <div class="product-price">
                  $${FormatCurrency(product.priceCents)}
                </div>
                <div class="product-quantity">
                  <span>
                    Quantity: <span class="quantity-label">${
                      cartItem.quantity
                    }</span>
                  </span>
                  <input class="quantity-input js-quantity-input-${product.id}">
                  <span class="update-quantity-link link-primary js-update-quantity-link" data-id="${
                    product.id
                  }">
                    Update
                  </span>
                  <span class="save-quantity-link link-primary js-save-quantity-link" data-id="${
                    product.id
                  }">Save</span>
                  <span class="delete-quantity-link link-primary js-delete-quantity-link" data-id=${
                    product.id
                  }>
                    Delete
                  </span>
                </div>
              </div>

              <div class="delivery-options">
                <div class="delivery-options-title">
                  Choose a delivery option:
                </div>
                ${DeliveryOptionsHTML(product, cartItem)}
              </div>
            </div>
          </div>`;
  });
  document.querySelector(".js-order-summary").innerHTML = html;

  function DeliveryOptionsHTML(product, cartItem) {
    let html = ``;
    DeliveryOptions.forEach((option) => {
      const today = dayjs();
      let PriceString = "";

      if (!option.Price) {
        PriceString = "FREE";
      } else {
        PriceString = `$${FormatCurrency(option.Price)}`;
      }

      let checked = "";
      if (option.id === cartItem.DeliveryOptionId) checked = "checked";

      html += `<div class="delivery-option js-delivery-option" data-product-id="${
        product.id
      }" data-delivery-id="${option.id}">
                  <input type="radio" ${checked}
                    class="delivery-option-input"
                    name="delivery-option-${product.id}">
                  <div>
                    <div class="delivery-option-date">
                      ${today
                        .add(option.DeliveryDays, "days")
                        .format("dddd, MMMM D")}
                    </div>
                    <div class="delivery-option-price">
                      ${PriceString} Shipping
                    </div>
                  </div>
                </div>`;
    });
    return html;
  }

  function RenderCheckoutQuantity() {
    document.querySelector(".js-checkout-header-middle-section").innerHTML = `
Checkout (<a class="return-to-home-link" href="amazon.html">${CartQuantity()} items</a
          >)`;
  }

  RenderCheckoutQuantity();

  document.querySelectorAll(".js-delete-quantity-link").forEach((button) => {
    button.addEventListener("click", () => {
      const productid = button.dataset.id;
      RemoveFromCart(productid);
      RenderCheckoutQuantity();
      RenderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-update-quantity-link").forEach((button) => {
    button.addEventListener("click", () => {
      const productid = button.dataset.id;
      const container = document.querySelector(
        `.js-cart-item-container-${productid}`
      );

      container.classList.add("is-editing-quantity");
      const input = document.querySelector(`.js-quantity-input-${productid}`);
      input.addEventListener("keydown", (key) => {
        if (key.key === "Enter") {
          if (input.value == 0) {
            RemoveFromCart(productid);
          } else {
            UpdateCartQuantity(productid, Number(input.value));
          }
          container.classList.remove("is-editing-quantity");
          RenderCheckoutQuantity();
          RenderPaymentSummary()
        }
      });
    });
  });

  document.querySelectorAll(".js-save-quantity-link").forEach((button) => {
    button.addEventListener("click", () => {
      const productid = button.dataset.id;
      const container = document.querySelector(
        `.js-cart-item-container-${productid}`
      );

      const input = document.querySelector(`.js-quantity-input-${productid}`);

      if (input.value == 0) {
        RemoveFromCart(productid);
      } else {
        UpdateCartQuantity(productid, Number(input.value));
      }
      container.classList.remove("is-editing-quantity");
      RenderCheckoutQuantity();
      RenderPaymentSummary();
    });
  });

  document.querySelectorAll(".js-delivery-option").forEach((option) => {
    option.addEventListener("click", () => {
      UpdateDeliveryOption(option.dataset.productId, option.dataset.deliveryId);
      RenderOrderSummary;
      RenderPaymentSummary();
    });
  });
}

