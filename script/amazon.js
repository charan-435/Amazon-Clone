import { cart, AddToCart, CartQuantity } from "../data/cart.js";
import { GetProduct, products, LoadProducts } from "../data/products.js";
import { FormatCurrency } from "./utils/money.js";

LoadProducts(RenderProductsGrid);

function RenderProductsGrid() {
  //DOM Manipulation for Render Products
  products.map((product) => {
    document.querySelector(
      ".js-products-grid"
    ).innerHTML += `<div class="product-container">
          <div class="product-image-container">
            <img class="product-image"
              src="${product.image}">
          </div>

          <div class="product-name limit-text-to-2-lines">
            ${product.name}
          </div>

          <div class="product-rating-container">
            <img class="product-rating-stars"
              src="images/ratings/rating-${product.rating.stars * 10}.png">
            <div class="product-rating-count link-primary">
              ${product.rating.count}
            </div>
          </div>

          <div class="product-price">
            $${FormatCurrency(product.priceCents)}
          </div>

          <div class="product-quantity-container">
            <select class="js-product-quantity-${product.id}">
              <option selected value="1">1</option>
              <option value="2">2</option>
              <option value="3">3</option>
              <option value=4>4</option>
              <option value="5">5</option>
              <option value="6">6</option>
              <option value="7">7</option>
              <option value="8">8</option>
              <option value="9">9</option>
              <option value="10">10</option>
            </select>
          </div>

          ${product.ExtraInfoHTML()}

          <div class="product-spacer"></div>

          <div class="added-to-cart js-added-to-cart-${product.id}">
            <img src="images/icons/checkmark.png">
            Added
          </div>

          <button class="add-to-cart-button button-primary js-add-to-cart" data-id="${
            product.id
          }">
            Add to Cart
          </button>
        </div>`;
  });

  document.querySelector(".js-cart-quantity").innerHTML = CartQuantity();

  //DOM MAnipulation for Add to cart
  document.querySelectorAll(".js-add-to-cart").forEach((button) => {
    button.addEventListener("click", () => {
      const ProductId = GetProduct(button.dataset.id).id;
      AddToCart(ProductId);
    }); //
  });
}
