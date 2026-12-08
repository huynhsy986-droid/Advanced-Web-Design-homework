const cartButtons = document.querySelectorAll(".cart-button");

cartButtons.forEach((cartButton) => {
  cartButton.addEventListener("click", () => {
    const productCard = cartButton.closest(".product-card");
    const productName = productCard.querySelector(".product-title").textContent;
    const cartMessage = productCard.querySelector(".cart-message");

    cartMessage.textContent = `Đã thêm ${productName} vào giỏ hàng.`;
  });
});