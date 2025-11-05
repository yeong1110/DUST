document.addEventListener("DOMContentLoaded", () => {
	const removeList = ["상품명", "상품요약정보", "소비자가", "판매가"];
	const selectors = [
			{ elements: ".sh12-detail-table span", parent: "tr" },
			{ elements: ".spec .title span", parent: "li" }
	];

	let titles = [];
	let parentEl = "";

	for (const { elements, parent } of selectors) {
			titles = document.querySelectorAll(elements);
			if (titles.length > 0) {
					parentEl = parent;
					break;
			}
	}

	if (titles.length > 0 && parentEl) {
			titles.forEach((el) => {
					if (removeList.includes(el.textContent.trim())) {
							const parentElement = el.closest(parentEl);
							if (parentElement) {
									parentElement.classList.add("displaynone");
							}
					}
			});
	}
})