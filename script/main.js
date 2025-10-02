const totalPriceElement = document.getElementById("total-price");

function updateTotal() {
  let total = 0;
  document.querySelectorAll(".cart-item").forEach(item => {
    const price = parseFloat(item.querySelector(".price").textContent.replace("$", ""));
    const quantity = parseInt(item.querySelector(".quantity").textContent);
    total += price * quantity;
  });
  totalPriceElement.textContent = `$${total.toFixed(2)}`;
}

document.querySelectorAll(".cart-item").forEach(item => {
  const plusBtn = item.querySelector(".plus");
  const minusBtn = item.querySelector(".minus");
  const quantityElement = item.querySelector(".quantity");
  const deleteBtn = item.querySelector(".delete");
  const likeBtn = item.querySelector(".like");

  plusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    quantityElement.textContent = quantity + 1;
    updateTotal();
  });

  minusBtn.addEventListener("click", () => {
    let quantity = parseInt(quantityElement.textContent);
    if (quantity > 1) {
      quantityElement.textContent = quantity - 1;
      updateTotal();
    }
  });

  deleteBtn.addEventListener("click", () => {
    item.remove();
    updateTotal();
  });

  likeBtn.addEventListener("click", () => {
    likeBtn.classList.toggle("liked");
  });
});

// Initial total calculation
updateTotal();
