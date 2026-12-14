// Product gallery: hover or keyboard focus on a thumbnail changes the large image.
const pdpMainImage = document.getElementById("pdp-main-product-image");
const pdpThumbs = document.querySelectorAll(".pdp-thumb");

function pdpShowImage(thumb) {
  const fileName = thumb.dataset.image;
  pdpMainImage.src = `images/${fileName}`;
  pdpThumbs.forEach(item => item.classList.toggle("is-active", item === thumb));
}

pdpThumbs.forEach(thumb => {
  thumb.addEventListener("mouseenter", () => pdpShowImage(thumb));
  thumb.addEventListener("focus", () => pdpShowImage(thumb));
  thumb.addEventListener("click", () => pdpShowImage(thumb));
});

// Color selection
document.querySelectorAll(".pdp-color").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".pdp-color").forEach(item => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
  });
});

// Size selection
document.querySelectorAll(".pdp-size").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".pdp-size").forEach(item => item.classList.remove("is-selected"));
    button.classList.add("is-selected");
  });
});

// Quantity controls
let pdpQty = 1;
const pdpQtyOutput = document.getElementById("pdp-quantity");
document.getElementById("pdp-minus").addEventListener("click", () => {
  pdpQty = Math.max(1, pdpQty - 1);
  pdpQtyOutput.textContent = pdpQty;
});
document.getElementById("pdp-plus").addEventListener("click", () => {
  pdpQty += 1;
  pdpQtyOutput.textContent = pdpQty;
});

// Demo cart feedback (connect this button to the team's real cart logic when merging)
document.getElementById("pdp-add-cart").addEventListener("click", () => {
  const chosenSize = document.querySelector(".pdp-size.is-selected")?.dataset.size || "Large";
  const chosenColor = document.querySelector(".pdp-color.is-selected")?.dataset.color || "Olive";
  document.getElementById("pdp-feedback").textContent =
    `${pdpQty} item(s) added — ${chosenColor}, ${chosenSize}.`;
});

document.getElementById("pdp-newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  alert("Thanks for subscribing!");
});
