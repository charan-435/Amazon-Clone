 export const cart=[];
 export function AddToCart(productid)
{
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
    const btn=document.querySelector(`.js-added-to-cart-${productid}`)
    btn.style.opacity=1;

    clearTimeout(btn.time)
    btn.time=setTimeout(() => {
      btn.style.opacity = 0; 
    }, 2000);
    //
}