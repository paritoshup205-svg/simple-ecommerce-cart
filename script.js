document.addEventListener('DOMContentLoaded',function(){
  const products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.99 },
  ];

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
cart.forEach(cart=>{
  renderCart();
})
  const productlist = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.name} - $${product.price.toFixed(2)}</span>
    <button class= "add"  data-id="${product.id}">Add to cart</button>
    <br><br>
    <button class= "delete" data-id="${product.id}">Remove the item</button> `;
    productlist.appendChild(productDiv);
  });

  productlist.addEventListener("click", (e) => {
    if (e.target.classList.contains("add")) {
      const productId = parseInt(e.target.getAttribute("data-id")); // because [e.target.getAttribute('data-id')] this was giving the value in string format

      const product = products.find((p) => p.id === productId);
      addTocart(product);
    }
  });

  productlist.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
      let productId = parseInt(e.target.getAttribute("data-id")); // because [e.target.getAttribute('data-id')] this was giving the value in string format
      const index = cart.findIndex((item) => item.id === productId);

      console.log(typeof index);
      if (index !== -1) {
        //"if index is -1 then Start from the last element and remove 1 item and we can get -1 if the id is 10 or 20 means that id which is not stored"
        cart.splice(index, 1);
        // cart = cart.filter((item) => item.id !== productId); //remove ALL matching items using:
      }

      renderCart(); //Without renderCart(), the data changes internally, but the webpage UI does not refresh.
    }
  });

  function addTocart(product) {
    cart.push(product);
    renderCart();
  }

  function renderCart() {
    cartItems.innerText = ""; // after adding it removes the line your cart is empty
    let totalPrice = 0;
    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((Item, index) => {
        totalPrice += Item.price;
        const cartItem = document.createElement("div");
        cartItem.innerHTML = `
           ${Item.name} - $${Item.price.toFixed(2)}
           `;

        cartItems.appendChild(cartItem);
      });
      totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
    } else {
      emptyCartMessage.classList.remove("hidden");
      cartTotalMessage.classList.add("hidden");
    }
    localStorage.setItem("cart", JSON.stringify(cart));
  }

  checkOutBtn.addEventListener("click", function () {
    cart.length = 0;
    totalPriceDisplay.textContent = `$${0.0}`;
    alert("Checkout Successfully");
    renderCart();
  });
  // renderCart(); //renderCart() redraws UI using restored cart data.
  // Without it:

  // data exists internally
  // webpage never updates

  //After refresh, there are no click actions happening, so only the directly executable code runs, and eventually renderCart() executes.”
})