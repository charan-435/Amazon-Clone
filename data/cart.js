export function SaveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function LoadCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

export let cart = LoadCart();

export function CartQuantity() {
  let cartquantity = 0;
  cart.forEach((item) => {
    cartquantity += item.quantity;
  });
  return cartquantity;
}

export function UpdateCartQuantity(productid, newquant) {
  const item = cart.find((p) => p.ProductId === productid);
  item.quantity = Number(newquant);
  SaveCart();
  document.querySelector(
    `.js-cart-item-container-${productid} .quantity-label`
  ).innerHTML = `${Number(newquant)}`;
}

function RenderCartQuantity() {
  document.querySelector(".js-cart-quantity").innerHTML = CartQuantity();
}

export function AddToCart(productid) {
  //Add selected quantity to cart
  const product = cart.find((p) => p.ProductId === productid);
  const select = document.querySelector(`.js-product-quantity-${productid}`);
  if (!product) {
    cart.push({
      ProductId: productid,
      quantity: Number(select.value),
      DeliveryOptionId: "1",
    });
  } else {
    product.quantity += Number(select.value);
  }

  SaveCart();
  RenderCartQuantity();

  const AddBtn = document.querySelector(`.js-added-to-cart-${productid}`);
  AddBtn.style.opacity = 1;

  clearTimeout(AddBtn.time);
  AddBtn.time = setTimeout(() => {
    AddBtn.style.opacity = 0;
  }, 2000);
  //
}

export function RemoveFromCart(productid) {
  const index = cart.findIndex((item) => item.ProductId === productid);
  if (index != -1) {
    cart.splice(index, 1);
    const container = document.querySelector(
      `.js-cart-item-container-${productid}`
    );
    container.remove();
  }
  SaveCart();
}

export function UpdateDeliveryOption(productid, deliveryId) {
  const product = cart.find((p) => p.ProductId === productid);

  product.DeliveryOptionId = deliveryId;

  SaveCart();
}
