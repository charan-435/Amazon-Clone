function Cart(storagekey) {
  const cart = {
    CartItems: undefined,
    LoadCart() {
      this.CartItems= JSON.parse(localStorage.getItem(storagekey)) || [];
    },
    SaveCart() {
      localStorage.setItem(storagekey, JSON.stringify(this.CartItems));
    },
    CartQuantity() {
      let cartquantity = 0;
      this.CartItems.forEach((item) => {
        cartquantity += item.quantity;
      });
      return cartquantity;
    },
    UpdateCartQuantity(productid, newquant) {
      const item = this.CartItems.find((p) => p.ProductId === productid);
      item.quantity = Number(newquant);
      this.SaveCart();
      document.querySelector(
        `.js-cart-item-container-${productid} .quantity-label`
      ).innerHTML = `${Number(newquant)}`;
    },
    RenderCartQuantity() {
      document.querySelector(".js-cart-quantity").innerHTML = CartQuantity();
    },
    AddToCart(productid) {
      //Add selected quantity to cart
      const product = this.CartItems.find((p) => p.ProductId === productid);
      const select = document.querySelector(
        `.js-product-quantity-${productid}`
      );
      if (!product) {
        this.CartItems.push({
          ProductId: productid,
          quantity: Number(select.value),
          DeliveryOptionId: "1",
        });
      } else {
        product.quantity += Number(select.value);
      }

      this.SaveCart();
      this.RenderCartQuantity();

      const AddBtn = document.querySelector(`.js-added-to-cart-${productid}`);
      AddBtn.style.opacity = 1;

      clearTimeout(AddBtn.time);
      AddBtn.time = setTimeout(() => {
        AddBtn.style.opacity = 0;
      }, 2000);
    },
  };
  return cart;
}

const cart=Cart("cart-oop")
cart.LoadCart()
console.log(cart);
