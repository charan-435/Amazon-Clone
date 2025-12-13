export let cart = [
  {
    ProductId: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    quantity: 1,
  },
  {
    ProductId: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    quantity: 2,
  },
  
];
export function AddToCart(productid) {
  //Add selected quantity to cart
  const product = cart.find((p) => p.ProductId === productid);
  const select = document.querySelector(`.js-product-quantity-${productid}`);
  if (!product) {
    cart.push({
      ProductId: productid,
      quantity: Number(select.value),
    });
  } else {
    product.quantity += Number(select.value);
  }
  //

  //Count Cart Quantity
  let cartquantity = 0;
  cart.forEach((item) => {
    cartquantity += item.quantity;
  });
  document.querySelector(".js-cart-quantity").innerHTML = cartquantity;
  //

  //Styling
  const btn = document.querySelector(`.js-added-to-cart-${productid}`);
  btn.style.opacity = 1;

  clearTimeout(btn.time);
  btn.time = setTimeout(() => {
    btn.style.opacity = 0;
  }, 2000);
  //
}

export function RemoveFromCart(productid) {
  const index = cart.findIndex((item) => item.ProductId === productid);
  if (index != -1) {
    cart.splice(index, 1);
  }
}
