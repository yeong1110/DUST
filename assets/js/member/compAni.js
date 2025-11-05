const initAni = () => {
	const mainPaths = document.querySelectorAll("path");
	mainPaths.forEach((el, i) => {
		const length = el.getTotalLength();
		el.style.setProperty("--delay", i * 100 + "ms");
		el.style.setProperty("--duration", length * 10 + "ms");
	});
}
document.addEventListener("DOMContentLoaded", initAni());