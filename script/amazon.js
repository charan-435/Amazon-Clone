import {cart} from "../data/cart.js";
import { products } from "../data/products.js";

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
            $${(product.priceCents / 100).toFixed(2)}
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

document.querySelectorAll(".js-add-to-cart").forEach((button) => {
  button.addEventListener("click", () => {

    const productid = products.find((p) => p.id === button.dataset.id).id;

    const product = cart.find((p) => p.productId === button.dataset.id);

    const select = document.querySelector(`.js-product-quantity-${productid}`);
    if (!product) {
      cart.push({
        productId: productid,
        quantity: Number(select.value),
      });
    } else {
      product.quantity += Number(select.value);
    }

    let cartquantity = 0;
    cart.forEach((item) => {
      cartquantity += item.quantity;
    });

    const btn=document.querySelector(`.js-added-to-cart-${productid}`)
    btn.style.opacity=1;

    clearTimeout(btn.time)
    btn.time=setTimeout(() => {
      btn.style.opacity = 0; 
    }, 2000);

    document.querySelector(".js-cart-quantity").innerHTML = cartquantity;
  });
});
