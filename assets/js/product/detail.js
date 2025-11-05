document.addEventListener("DOMContentLoaded", () => {
  sh12Swiper(".sh12-detail-swiper", sh12DetailOption);
  removePrice();
  handleResize();

  // [..."KRW 1,34,0235 KRW".matchAll(/([$원A-Z\\\\]*)\s*[\d,]+\s*([A-Z원]*)/g)]

  // [0] = 원래 값
  // [1] = 앞의 값
  // [2] = 뒤의 값
  const priceOrigin = document.querySelector(
    ".sh12-detail-custom .price-origin"
  );
  const price = document.querySelector(".sh12-detail-custom .price");
  const priceOriginText = priceOrigin.textContent;
  const priceText = price.textContent.match(/[0-9,]+/g);

  const findRegEx = new RegExp(/([$원A-Z₩]*\s*)[\d,]+(\s*[A-Z원₩]*)/g);
  const test = [...priceOriginText.matchAll(findRegEx)][0];
  price.textContent = test[1] + priceText + test[2];

  // 가격 같으면 지우기
  if (priceOriginText == price.textContent) {
    priceOrigin.textContent = "";
  }
});

const removePrice = () => {
  const removeEl = document.querySelector(".price-origin");
  const originalPriceEl = document.querySelector(".sh12-detail-custom-price");
  const originalPrice = parsePrice(
    originalPriceEl.getAttribute("sh12-price-origin")
  );
  originalPrice === 0 ||
  !originalPrice ||
  originalPrice == undefined ||
  originalPrice == null ||
  originalPrice == NaN
    ? removeEl.remove()
    : "";
};
// detial보이는 리사이즈
window.addEventListener("resize", handleResize);

function handleResize() {
  const isMobile = document.documentElement.clientWidth < 1056;

  const tabEls = document.querySelectorAll(".sh12-detail-tab li");
  const tabBoxs = document.querySelectorAll(".sh12-tab-box");
  const activeEls = document.querySelectorAll(
    isMobile ? ".sh12-detail-mob-active" : ".sh12-detail-pc-active"
  );

  [...tabEls, ...tabBoxs].forEach((el) => el.classList.remove("active"));

  activeEls.forEach((el) => el.classList.add("active"));
}
