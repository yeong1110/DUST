document.addEventListener("DOMContentLoaded", () => {
	setTimeout(displaySalePercent, 300);
});

const displaySalePercent = () => {
	const mainElement = document.querySelector("#sh12");
	if (!mainElement) return;

	const priceElements = document.querySelectorAll(".sh12-detail-custom-price");
	priceElements.forEach((priceElement) => {
			addDiscountBadge(priceElement);
	});
};

const addDiscountBadge = (priceElement) => {
	const originalPrice = parsePrice(priceElement.getAttribute("sh12-price-origin"));
	const salePrice = parsePrice(priceElement.getAttribute("sh12-price"));

	if (isValidPrice(originalPrice, salePrice)) {
			const discountPercentage = calculateDiscountPercentage(originalPrice, salePrice);
			const discountBadge = createDiscountBadge(discountPercentage);
			priceElement.prepend(discountBadge);
	}
};

const parsePrice = (priceString) => {
	return parseInt(priceString?.replace(/[^0-9]/g, "")) || 0;
};

// 유효성 검사
const isValidPrice = (originalPrice, salePrice) => {
	return originalPrice > 0 && salePrice > 0 && originalPrice !== salePrice;
};

const calculateDiscountPercentage = (originalPrice, salePrice) => {
	return `${(((originalPrice - salePrice) / originalPrice) * 100).toFixed(0)}%`;
};

const createDiscountBadge = (discountText) => {
	const badge = document.createElement("span");
	badge.className = "sh12-percent";
	badge.textContent = discountText;
	return badge;
};