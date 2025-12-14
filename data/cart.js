


function SaveCart(){
  localStorage.setItem("cart",JSON.stringify(cart));
}
function LoadCart()
{
  return JSON.parse(localStorage.getItem("cart")) || [];
}
export let cart = LoadCart();
console.log(cart)

export function RenderCart()
{
  //Count Cart Quantity
  let cartquantity = 0;
  cart.forEach((item) => {
    cartquantity += item.quantity;
  });
  document.querySelector(".js-cart-quantity").innerHTML = cartquantity;
  //

}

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
  SaveCart();
  RenderCart();
  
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
  SaveCart();
}
