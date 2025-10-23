let body = document.querySelector("body");
let shoe = document.querySelector(".shoe");
let addToCartBtn = document.querySelector(".add-to-cart");

function changeBackgroundColor(color, img) {
  shoe.classList.add("troca-efeito");

  body.style.background = color;

  addToCartBtn.style.background = color;

  setTimeout(() => {
    shoe.src = img;

    shoe.classList.remove("troca-efeito");
  }, 600);
}
