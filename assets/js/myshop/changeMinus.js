document.addEventListener("DOMContentLoaded", () => {
	const mileEls = document.querySelectorAll(".money");
	mileEls.forEach((el) => {
		el.textContent.includes("-") ? el.classList.add("minus") : "";
	});
});