document.addEventListener("DOMContentLoaded", () => {

  /* ================= NEWSLETTER (ALL PAGES) ================= */
  const newsletterForm = document.querySelector(".footer-form");

  if (newsletterForm) {
    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!this.checkValidity()) return;

      alert("Thank you for subscribing to our Newsletter!");
      this.reset();
    });
  }


  /* ================= CONTACT FORM (CONTACT PAGE ONLY) ================= */
  const contactForm = document.getElementById("contact-form");

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const telephone = document.getElementById("telephone").value;
      const message = document.getElementById("message").value;
      const customOrder = document.getElementById("customOrder").checked;

      const customerInfo = {
        name,
        email,
        telephone,
        message,
        customOrder
      };

      localStorage.setItem(name, JSON.stringify(customerInfo));

      alert(`Thank you for your message, ${name}!`);
      contactForm.reset();
    });
  }


  /* ================= CART (GALLERY PAGE ONLY) ================= */
  const viewCartButton = document.getElementById("view-cart-button");

  if (viewCartButton) {

    let cartItems = JSON.parse(sessionStorage.getItem("cartItems")) || [];

    const cartModal = document.getElementById("cart-modal");
    const cartList = document.getElementById("cart-items");
    const closeCartButton = document.getElementById("close-cart-modal");
    const clearCartButton = document.getElementById("clear-cart-button");

    document.querySelectorAll(".add-to-cart-button").forEach(button => {
      button.addEventListener("click", () => {
        const itemName = button.dataset.item;
        cartItems.push(itemName);
        sessionStorage.setItem("cartItems", JSON.stringify(cartItems));
        alert(`Item added to cart: ${itemName}`);
      });
    });


    function displayCartItems() {
      cartList.innerHTML = "";

      if (cartItems.length === 0) {
        cartList.innerHTML = "<li>Your cart is empty.</li>";
        return;
      }

      cartItems.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        cartList.appendChild(li);
      });
    }

    viewCartButton.addEventListener("click", () => {
      displayCartItems();
      cartModal.style.display = "block";
    });

    closeCartButton.addEventListener("click", () => {
      cartModal.style.display = "none";
    });

    clearCartButton.addEventListener("click", () => {
      cartItems = [];
      sessionStorage.removeItem("cartItems");
      displayCartItems();
      alert("Cart cleared");
    });


    const processOrderButton = document.getElementById("process-order-button");

processOrderButton.addEventListener("click", () => {
  if (cartItems.length === 0) {
    alert("Your cart is empty.");
    return;
  }

  alert("Thank you for your order.");

  // Clear cart data
  cartItems = [];
  sessionStorage.removeItem("cartItems");

  // Update UI
  displayCartItems();

});

}

});
